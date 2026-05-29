import { Link, NavLink } from 'react-router-dom';
import { Trophy, Users, User, Shield, LayoutDashboard } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/competitions', label: 'Competitions', icon: Trophy },
  { to: '/teams', label: 'Teams', icon: Users },
  { to: '/players', label: 'Players', icon: User },
  { to: '/admin', label: 'Admin', icon: Shield },
];

export default function TopNav() {
  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{
        background: 'rgba(6,10,20,0.85)',
        borderColor: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg transition-transform duration-150 group-hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #059669 0%, #10B981 100%)' }}
            >
              <Trophy className="h-4 w-4 text-white" />
            </div>
            <span className="hidden font-bold tracking-tight text-white sm:inline">
              Football<span style={{ color: '#10B981' }}>League</span>
            </span>
          </Link>

          {/* Nav */}
          <nav className="flex items-center gap-0.5 overflow-x-auto scrollbar-thin">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `group flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:bg-pitch-700 hover:text-white'
                  }`
                }
                style={({ isActive }) =>
                  isActive
                    ? {
                        background: 'rgba(16,185,129,0.15)',
                        color: '#10B981',
                        boxShadow: '0 0 0 1px rgba(16,185,129,0.3)',
                      }
                    : {}
                }
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
