import Link from 'next/link';
import { plansHref } from '@/lib/list-options';

export default function Pagination({ q, sort, page, totalPages }) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav className="pagination" aria-label="Pages">
      {page > 1 ? (
        <Link href={plansHref({ q, sort, page: Math.min(page - 1, totalPages) })}>Previous</Link>
      ) : (
        <span className="muted">Previous</span>
      )}
      <span>
        Page {page} of {totalPages}
      </span>
      {page < totalPages ? (
        <Link href={plansHref({ q, sort, page: page + 1 })}>Next</Link>
      ) : (
        <span className="muted">Next</span>
      )}
    </nav>
  );
}
