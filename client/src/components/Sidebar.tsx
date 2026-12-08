import { NavLink } from 'react-router-dom';
import { useMonitor } from '../hooks/useMonitor';

const link = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-accent/10 text-accent' : 'text-gray-400 hover:bg-white/5 hover:text-gray-100'
  }`;

export default function Sidebar() {
  const { connected } = useMonitor();
  return (
    <aside className="flex items-center gap-4 border-b border-line bg-panel px-4 py-3 md:w-56 md:flex-col md:items-stretch md:border-b-0 md:border-r md:py-6">
      <div className="flex items-center gap-2 md:mb-6 md:px-3">
        <span className="h-3 w-3 animate-pulse rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" />
        <span className="font-semibold tracking-tight">PulseWatch</span>
      </div>
      <nav className="flex gap-1 md:flex-col">
        <NavLink to="/" end className={link}>Dashboard</NavLink>
        <NavLink to="/servers" className={link}>Servers</NavLink>
      </nav>
      <div className="ml-auto flex items-center gap-2 text-xs text-gray-500 md:ml-0 md:mt-auto md:px-3">
        <span className={`h-2 w-2 rounded-full ${connected ? 'bg-emerald-400' : 'bg-red-500'}`} />
        {connected ? 'Live' : 'Disconnected'}
      </div>
    </aside>
  );
}
