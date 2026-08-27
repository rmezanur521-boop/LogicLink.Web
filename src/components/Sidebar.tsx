import { NavLink } from 'react-router-dom';

const linkBaseClass =
  'flex items-center gap-3 rounded-md px-4 py-2.5 text-sm transition';
const activeClass = 'bg-panel2 text-ink border-l-2 border-copper';
const inactiveClass = 'text-muted hover:text-ink hover:bg-panel2/60';

export default function Sidebar() {
  return (
    <aside className="w-60 shrink-0 border-r border-border px-4 py-8">
      <div className="mb-8 flex items-center gap-2 px-2">
        <div className="flex h-8 w-8 items-center justify-center rounded border border-copper bg-panel2">
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
            <path d="M2 4h5v5h5v5h4" stroke="#4FB8A6" strokeWidth="2" />
          </svg>
        </div>
        <p className="font-mono text-sm font-bold tracking-wide text-ink">LOGICLINK</p>
      </div>

      <nav className="flex flex-col gap-1">
        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) =>
            `${linkBaseClass} ${isActive ? activeClass : inactiveClass}`
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/trash"
          className={({ isActive }) =>
            `${linkBaseClass} ${isActive ? activeClass : inactiveClass}`
          }
        >
          Trash
        </NavLink>
      </nav>
    </aside>
  );
}