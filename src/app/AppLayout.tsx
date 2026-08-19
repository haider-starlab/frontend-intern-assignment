import { NavLink, Outlet } from 'react-router-dom';

const linkBase = 'rounded-sm px-3 py-2 font-semibold no-underline';

/**
 * Chrome shared by every route: skip link, banner header, and the single
 * <main> landmark that route content renders into.
 */
export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="sticky top-0 z-10 border-b border-line bg-surface">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-6 py-3">
          <NavLink
            to="/"
            className="inline-flex items-center gap-3 font-bold tracking-tight text-ink no-underline"
          >
            <span aria-hidden="true" className="h-5 w-2.5 rounded-xs bg-accent" />
            FieldOps Console
          </NavLink>

          <nav aria-label="Primary">
            <NavLink
              to="/"
              end
              /* Active state carries a background as well as a colour, so it
                 does not depend on colour alone. */
              className={({ isActive }) =>
                isActive
                  ? `${linkBase} bg-accent-soft text-accent`
                  : `${linkBase} text-muted hover:bg-sunken hover:text-ink`
              }
            >
              Overview
            </NavLink>
          </nav>
        </div>
      </header>

      {/* Focusable for the skip link, but it should not paint a ring when
          focused that way — hence focus:outline-none. */}
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-page flex-1 p-6 focus:outline-none"
      >
        <Outlet />
      </main>
    </div>
  );
}
