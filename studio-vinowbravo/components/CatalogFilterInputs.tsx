import {useEffect, useState, type ChangeEvent} from 'react'
import {Box, Button, Card, Checkbox, Flex, Select, Text} from '@sanity/ui'
import {
  set,
  unset,
  useClient,
  type ArrayOfPrimitivesInputProps,
  type StringInputProps,
} from 'sanity'

export type FilterGroupKey =
  | 'brands'
  | 'collections'
  | 'categories'
  | 'stones'
  | 'metals'
  | 'assays'

interface FilterOptionItem {
  value: string
  labelRu: string
  labelEn?: string
  swatchColor?: string
}

type CatalogFiltersDoc = Partial<Record<FilterGroupKey, FilterOptionItem[]>>

const FILTERS_QUERY = `*[_type == "catalogFilters"] | order(_id == "catalogFilters-main" desc, _updatedAt desc)[0] {
  brands[] { value, labelRu, labelEn },
  collections[] { value, labelRu, labelEn },
  categories[] { value, labelRu, labelEn },
  stones[] { value, labelRu, labelEn, swatchColor },
  metals[] { value, labelRu, labelEn, swatchColor },
  assays[] { value, labelRu, labelEn }
}`

function useCatalogFilterOptions(groupKey: FilterGroupKey): {
  options: FilterOptionItem[]
  loading: boolean
} {
  const client = useClient({apiVersion: '2025-01-01'})
  const [options, setOptions] = useState<FilterOptionItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    const load = () => {
      client
        .fetch<CatalogFiltersDoc | null>(FILTERS_QUERY)
        .then((doc) => {
          if (!active) return
          const raw = doc?.[groupKey]
          const clean = Array.isArray(raw)
            ? raw.filter((item): item is FilterOptionItem => Boolean(item?.value && item?.labelRu))
            : []
          setOptions(clean)
          setLoading(false)
        })
        .catch(() => {
          if (active) setLoading(false)
        })
    }

    load()

    const sub = client
      .listen('*[_type == "catalogFilters"]', {}, {includeResult: false})
      .subscribe(() => {
        load()
      })

    return () => {
      active = false
      sub.unsubscribe()
    }
  }, [client, groupKey])

  return {options, loading}
}

export function createFilterSelectInput(groupKey: FilterGroupKey, emptyHint: string) {
  return function CatalogFilterSelectInput(props: StringInputProps) {
    const {value = '', onChange, readOnly, elementProps} = props
    const {options, loading} = useCatalogFilterOptions(groupKey)

    const hasCurrentInOptions = !value || options.some((opt) => opt.value === value)

    const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
      const next = event.currentTarget.value
      onChange(next ? set(next) : unset())
    }

    if (loading) {
      return (
        <Card padding={3} radius={2} border tone="transparent">
          <Text size={1} muted>
            Загрузка вариантов из «Настройки фильтров каталога»…
          </Text>
        </Card>
      )
    }

    if (options.length === 0) {
      return (
        <Flex direction="column" gap={2}>
          {props.renderDefault(props)}
          <Text size={1} muted>
            {emptyHint}
          </Text>
        </Flex>
      )
    }

    return (
      <Flex direction="column" gap={2}>
        <Select
          id={elementProps.id}
          ref={elementProps.ref}
          onBlur={elementProps.onBlur}
          onFocus={elementProps.onFocus}
          value={value}
          onChange={handleChange}
          disabled={readOnly}
        >
          <option value="">— Выберите из настроек фильтров —</option>
          {!hasCurrentInOptions && (
            <option value={value}>{value} (нет в текущих фильтрах)</option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.labelRu}
              {opt.labelRu !== opt.value ? ` (${opt.value})` : ''}
            </option>
          ))}
        </Select>
      </Flex>
    )
  }
}

export function createFilterMultiInput(groupKey: FilterGroupKey, emptyHint: string) {
  return function CatalogFilterMultiInput(props: ArrayOfPrimitivesInputProps) {
    const {value, onChange, readOnly} = props
    const {options, loading} = useCatalogFilterOptions(groupKey)
    const selected = Array.isArray(value)
      ? value.filter((item): item is string => typeof item === 'string')
      : []

    const toggleValue = (val: string) => {
      if (readOnly) return
      const exists = selected.includes(val)
      const next = exists ? selected.filter((item) => item !== val) : [...selected, val]
      onChange(next.length > 0 ? set(next) : unset())
    }

    if (loading) {
      return (
        <Card padding={3} radius={2} border tone="transparent">
          <Text size={1} muted>
            Загрузка вариантов из «Настройки фильтров каталога»…
          </Text>
        </Card>
      )
    }

    if (options.length === 0) {
      return (
        <Flex direction="column" gap={2}>
          {props.renderDefault(props)}
          <Text size={1} muted>
            {emptyHint}
          </Text>
        </Flex>
      )
    }

    const extraLegacy = selected.filter((val) => !options.some((opt) => opt.value === val))

    return (
      <Flex direction="column" gap={3}>
        <Flex wrap="wrap" gap={2}>
          {options.map((opt) => {
            const checked = selected.includes(opt.value)
            return (
              <Card
                key={opt.value}
                as="label"
                padding={2}
                paddingX={3}
                radius={2}
                border
                tone={checked ? 'primary' : 'default'}
                style={{cursor: readOnly ? 'default' : 'pointer', userSelect: 'none'}}
              >
                <Flex align="center" gap={2}>
                  <Checkbox
                    checked={checked}
                    disabled={readOnly}
                    onChange={() => toggleValue(opt.value)}
                  />
                  {opt.swatchColor && (
                    <Box
                      style={{
                        width: 11,
                        height: 11,
                        borderRadius: '50%',
                        backgroundColor: opt.swatchColor,
                        border: '1px solid rgba(128, 128, 128, 0.45)',
                        flexShrink: 0,
                      }}
                    />
                  )}
                  <Text size={1} weight={checked ? 'semibold' : 'regular'}>
                    {opt.labelRu}
                  </Text>
                </Flex>
              </Card>
            )
          })}

          {extraLegacy.map((val) => (
            <Card
              key={val}
              as="label"
              padding={2}
              paddingX={3}
              radius={2}
              border
              tone="caution"
              style={{cursor: readOnly ? 'default' : 'pointer', userSelect: 'none'}}
            >
              <Flex align="center" gap={2}>
                <Checkbox
                  checked
                  disabled={readOnly}
                  onChange={() => toggleValue(val)}
                />
                <Text size={1}>{val} (архив)</Text>
              </Flex>
            </Card>
          ))}
        </Flex>

        <Text size={1} muted>
          Список подтягивается автоматически из раздела «Настройки фильтров каталога».
        </Text>
      </Flex>
    )
  }
}

export function createQuickPickStringInput(
  groupKey: FilterGroupKey,
  lang: 'ru' | 'en',
) {
  return function QuickPickStringInput(props: StringInputProps) {
    const {value = '', onChange, readOnly} = props
    const {options} = useCatalogFilterOptions(groupKey)

    const handlePick = (label: string) => {
      if (readOnly) return
      const trimmed = value.trim()
      if (!trimmed) {
        onChange(set(label))
        return
      }
      if (trimmed.toLowerCase().includes(label.toLowerCase())) return
      onChange(set(`${trimmed}, ${label.toLowerCase()}`))
    }

    return (
      <Flex direction="column" gap={2}>
        {props.renderDefault(props)}
        {options.length > 0 && (
          <Flex wrap="wrap" gap={1} align="center">
            <Text size={0} muted style={{marginRight: 4}}>
              Из фильтров:
            </Text>
            {options.map((opt) => {
              const label =
                lang === 'en' ? opt.labelEn?.trim() || opt.labelRu : opt.labelRu
              return (
                <Button
                  key={opt.value}
                  mode="ghost"
                  tone="default"
                  fontSize={0}
                  padding={2}
                  text={`+ ${label}`}
                  disabled={readOnly}
                  onClick={() => handlePick(label)}
                />
              )
            })}
          </Flex>
        )}
      </Flex>
    )
  }
}
