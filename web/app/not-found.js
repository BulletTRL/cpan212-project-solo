import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="card">
      <h1>Not found</h1>
      <p>That page or meal plan doesn&apos;t exist. It may have been deleted.</p>
      <Link href="/plans">See all meal plans</Link>
    </section>
  );
}
