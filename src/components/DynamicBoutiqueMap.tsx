import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Crosshair, Minus, Plus } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/products';

interface YMaps3Global {
  ready: Promise<void>;
  YMap: new (
    container: HTMLElement,
    props: {
      location: { center: [number, number]; zoom: number };
      theme?: 'dark' | 'light';
    },
  ) => {
    addChild: (child: unknown) => void;
    update: (props: { location: { center?: [number, number]; zoom?: number; duration?: number } }) => void;
    destroy: () => void;
  };
  YMapDefaultSchemeLayer: new (props: { theme?: 'dark' | 'light' }) => unknown;
  YMapDefaultFeaturesLayer: new (props: Record<string, never>) => unknown;
  YMapMarker: new (props: { coordinates: [number, number] }, element: HTMLElement) => unknown;
}

declare global {
  interface Window {
    ymaps3?: YMaps3Global;
  }
}

const DEFAULT_ZOOM = 15;
const METRO_UNIVERSITET_COORDS: [number, number] = [55.69322, 37.53445];
const INITIAL_CENTER_COORDS: [number, number] = [55.6925, 37.5306];

let ymapsScriptPromise: Promise<YMaps3Global> | null = null;

function loadYandexMapsV3(apiKey: string): Promise<YMaps3Global> {
  if (window.ymaps3) {
    return window.ymaps3.ready.then(() => window.ymaps3!);
  }
  if (ymapsScriptPromise) return ymapsScriptPromise;

  ymapsScriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://api-maps.yandex.ru/v3/?apikey=${encodeURIComponent(apiKey)}&lang=ru_RU`;
    script.async = true;
    script.onload = () => {
      if (!window.ymaps3) {
        reject(new Error('ymaps3 unavailable'));
        return;
      }
      window.ymaps3.ready.then(() => resolve(window.ymaps3!)).catch(reject);
    };
    script.onerror = () => reject(new Error('Failed to load Yandex Maps JS API v3'));
    document.head.appendChild(script);
  });

  return ymapsScriptPromise;
}

function createBoutiquePinHtml(): string {
  const url = BOUTIQUE_INFO.yandexMapsOpenUrl;
  return `
    <div class="bmap-pin">
      <a
        href="${url}"
        target="_blank"
        rel="noopener noreferrer"
        class="bmap-pin__link"
        title="Открыть ROBERTO BRAVO в Яндекс Картах"
      >
        <span class="bmap-pin__card">
          <span class="bmap-pin__eyebrow">ТЦ «КАПИТОЛИЙ» · 1 ЭТАЖ</span>
          <span class="bmap-pin__title">ROBERTO BRAVO</span>
          <span class="bmap-pin__cta">Открыть в Яндекс Картах ↗</span>
        </span>
        <span class="bmap-pin__marker">
          <span class="bmap-pin__pulse"></span>
          <span class="bmap-pin__ring">
            <span class="bmap-pin__diamond"></span>
          </span>
        </span>
      </a>
    </div>
  `;
}

export function DynamicBoutiqueMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const yandexMapRef = useRef<{
    update: (props: { location: { center?: [number, number]; zoom?: number; duration?: number } }) => void;
    destroy: () => void;
  } | null>(null);
  const yandexZoomRef = useRef<number>(DEFAULT_ZOOM);
  const [engine, setEngine] = useState<'yandex' | 'leaflet'>('leaflet');

  const { lat, lon } = BOUTIQUE_INFO.coordinates;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    const apiKey = (import.meta.env.VITE_YANDEX_MAPS_API_KEY as string | undefined)?.trim();

    const mountLeaflet = () => {
      if (cancelled || !container) return;
      setEngine('leaflet');

      const map = L.map(container, {
        center: INITIAL_CENTER_COORDS,
        zoom: DEFAULT_ZOOM,
        minZoom: 11,
        maxZoom: 19,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: true,
      });

      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
      }).addTo(map);

      // Subtle dashed walking route from м. Университет to ТЦ Капитолий
      L.polyline(
        [
          METRO_UNIVERSITET_COORDS,
          [55.69278, 37.53205],
          [lat, lon],
        ],
        {
          color: '#81D8D0',
          weight: 2.2,
          opacity: 0.82,
          dashArray: '5 7',
        },
      ).addTo(map);

      // Metro «Университет» subtle reference badge
      const metroIcon = L.divIcon({
        className: 'bmap-metro-wrap',
        html: `
          <div class="bmap-metro">
            <span class="bmap-metro__badge">М</span>
            <span class="bmap-metro__label">Университет</span>
          </div>
        `,
        iconSize: [118, 26],
        iconAnchor: [59, 13],
      });
      L.marker(METRO_UNIVERSITET_COORDS, { icon: metroIcon, interactive: false }).addTo(map);

      // Signature clickable ROBERTO BRAVO pin (opens Yandex Maps card directly)
      const boutiqueIcon = L.divIcon({
        className: 'bmap-pin-wrap',
        html: createBoutiquePinHtml(),
        iconSize: [220, 118],
        iconAnchor: [110, 102],
      });
      L.marker([lat, lon], { icon: boutiqueIcon, zIndexOffset: 1000 }).addTo(map);

      leafletMapRef.current = map;
    };

    if (apiKey) {
      loadYandexMapsV3(apiKey)
        .then((ymaps3) => {
          if (cancelled || !container) return;
          setEngine('yandex');

          const ymap = new ymaps3.YMap(container, {
            location: { center: [lon, lat], zoom: DEFAULT_ZOOM },
            theme: 'dark',
          });
          ymap.addChild(new ymaps3.YMapDefaultSchemeLayer({ theme: 'dark' }));
          ymap.addChild(new ymaps3.YMapDefaultFeaturesLayer({}));

          const markerRoot = document.createElement('div');
          markerRoot.className = 'bmap-ymaps-anchor';
          markerRoot.innerHTML = createBoutiquePinHtml();
          ymap.addChild(new ymaps3.YMapMarker({ coordinates: [lon, lat] }, markerRoot));

          yandexZoomRef.current = DEFAULT_ZOOM;
          yandexMapRef.current = ymap;
        })
        .catch(() => {
          mountLeaflet();
        });
    } else {
      mountLeaflet();
    }

    return () => {
      cancelled = true;
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
      if (yandexMapRef.current) {
        yandexMapRef.current.destroy();
        yandexMapRef.current = null;
      }
    };
  }, [lat, lon]);

  const handleZoom = (delta: number) => {
    if (leafletMapRef.current) {
      leafletMapRef.current.setZoom(leafletMapRef.current.getZoom() + delta);
      return;
    }
    if (yandexMapRef.current) {
      const nextZoom = Math.min(19, Math.max(11, yandexZoomRef.current + delta));
      yandexZoomRef.current = nextZoom;
      yandexMapRef.current.update({ location: { zoom: nextZoom, duration: 240 } });
    }
  };

  const handleRecenter = () => {
    if (leafletMapRef.current) {
      leafletMapRef.current.flyTo(INITIAL_CENTER_COORDS, DEFAULT_ZOOM, { duration: 0.55 });
      return;
    }
    if (yandexMapRef.current) {
      yandexZoomRef.current = DEFAULT_ZOOM;
      yandexMapRef.current.update({
        location: { center: [lon, lat], zoom: DEFAULT_ZOOM, duration: 420 },
      });
    }
  };

  return (
    <div className="bmap">
      <div
        ref={containerRef}
        className="bmap__canvas"
        aria-label="Интерактивная карта проезда к Ювелирному салону ROBERTO BRAVO в ТЦ Капитолий"
      />

      {/* Custom obsidian & Tiffany zoom / recenter controls */}
      <div className="bmap__controls" aria-label="Управление масштабом карты">
        <button
          type="button"
          className="bmap__ctrl-btn"
          onClick={() => handleZoom(1)}
          aria-label="Приблизить карту"
          title="Приблизить"
        >
          <Plus size={15} strokeWidth={1.6} />
        </button>
        <button
          type="button"
          className="bmap__ctrl-btn"
          onClick={() => handleZoom(-1)}
          aria-label="Отдалить карту"
          title="Отдалить"
        >
          <Minus size={15} strokeWidth={1.6} />
        </button>
        <button
          type="button"
          className="bmap__ctrl-btn"
          onClick={handleRecenter}
          aria-label="Вернуться к салону ROBERTO BRAVO"
          title="К салону"
        >
          <Crosshair size={14} strokeWidth={1.6} />
        </button>
      </div>

      {engine === 'leaflet' && (
        <span className="bmap__attrib">© OpenStreetMap</span>
      )}
    </div>
  );
}
