import './AmbientBackdrop.css';

/**
 * Full-site pearlescent butterfly-wing background:
 * soft mist-blue heart with 3 lighter rosy-beige silk gradients
 * gliding smoothly across the entire viewport.
 */
export function AmbientBackdrop() {
  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <div className="ambient-backdrop__blue-heart" />
      <div className="ambient-backdrop__orb ambient-backdrop__orb--1" />
      <div className="ambient-backdrop__orb ambient-backdrop__orb--2" />
      <div className="ambient-backdrop__orb ambient-backdrop__orb--3" />
    </div>
  );
}
