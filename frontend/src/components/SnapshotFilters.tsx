import { CalendarDays, RefreshCw, SlidersHorizontal } from 'lucide-react'
import { useApp, useSnapshot } from '../app/context'

export function SnapshotFilters() {
  const { filters, setFilters } = useApp()
  const query = useSnapshot()
  return (
    <div className="global-filters">
      <div className="inline-filters">
        <label className="select-field">
          <CalendarDays size={16} aria-hidden="true" />
          <span>Período</span>
          <select
            aria-label="Período"
            value={filters.days}
            onChange={(event) =>
              setFilters({
                ...filters,
                days: Number(event.target.value) as 7 | 30 | 90,
              })
            }
          >
            {(query.data?.available_filters.days ?? [7, 30, 90]).map((days) => (
              <option value={days} key={days}>
                Últimos {days} dias
              </option>
            ))}
          </select>
        </label>
        <span className="filter-divider" aria-hidden="true" />
        <label className="select-field">
          <SlidersHorizontal size={15} aria-hidden="true" />
          <span>Tag</span>
          <select
            aria-label="Tag"
            value={filters.tag}
            onChange={(event) =>
              setFilters({ ...filters, tag: event.target.value })
            }
          >
            <option value="">Todas as tags</option>
            {query.data?.available_filters.tags.map((tag) => (
              <option key={tag}>{tag}</option>
            ))}
          </select>
        </label>
      </div>
      <button
        className="button subtle"
        disabled={query.isFetching}
        onClick={() => void query.refetch()}
      >
        <RefreshCw
          size={15}
          className={query.isFetching ? 'spin' : ''}
          aria-hidden="true"
        />
        Atualizar snapshot
      </button>
    </div>
  )
}
