import Link from 'next/link';
import { SORT_OPTIONS, plansHref } from '@/lib/list-options';

export default function PlanFilters({ q, sort }) {
  return (
    <div className="filters card">
      <form action="/plans" className="search">
        <label htmlFor="q" className="sr-only">
          Search plans by name
        </label>
        <input id="q" name="q" defaultValue={q} placeholder="Search plans by name" maxLength={60} />
        <input type="hidden" name="sort" value={sort} />
        <button type="submit" className="button">
          Search
        </button>
        {q && (
          <Link href={plansHref({ sort })} className="button secondary">
            Clear
          </Link>
        )}
      </form>

      <nav className="sort" aria-label="Sort plans">
        <span className="muted">Sort:</span>
        {SORT_OPTIONS.map((option) => (
          <Link
            key={option.value}
            href={plansHref({ q, sort: option.value })}
            aria-current={option.value === sort ? 'page' : undefined}
          >
            {option.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
