import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <section className="max-w-lg my-auto min-h-4/5 rounded-lg border border-line bg-surface p-8 mx-auto">
      <h1 className="mb-3 text-xl font-bold">Page not found</h1>
      <p className="mb-4 text-muted">That route does not exist in the console.</p>
      <Link to="/">Back to the operations overview</Link>
    </section>
  );
}
