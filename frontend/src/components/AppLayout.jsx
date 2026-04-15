import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogOut, Settings, Vote, Trophy, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/elections', label: 'Elections', icon: Vote },
  { to: '/results', label: 'Results', icon: Trophy },
  { to: '/admin', label: 'Admin', icon: Settings, adminOnly: true },
];

const AppLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const filteredNav = navItems.filter((item) => !item.adminOnly || user?.role === 'admin');

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 md:grid-cols-[240px,1fr]">
        <aside className="bg-slate-900 px-5 py-6 text-white">
          <Link to="/dashboard" className="mb-8 flex items-center gap-2 font-heading text-2xl font-bold">
            <UserCheck className="text-emerald-400" />
            BallotHub
          </Link>
          <nav className="space-y-2">
            {filteredNav.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                    isActive ? 'bg-emerald-500 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                <Icon size={16} />
                {label}
              </NavLink>
            ))}
          </nav>
          <button
            onClick={handleLogout}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 px-3 py-2 text-sm text-slate-200 transition hover:bg-slate-800"
          >
            <LogOut size={16} />
            Logout
          </button>
        </aside>

        <main className="relative overflow-hidden">
          <header className="flex items-center justify-between border-b border-slate-200 bg-white/80 px-6 py-4 backdrop-blur">
            <h1 className="font-heading text-xl font-semibold text-slate-900">Online Voting System</h1>
            <div className="rounded-full bg-emerald-50 px-4 py-1 text-sm text-emerald-700">
              {user?.name} ({user?.role})
            </div>
          </header>
          <div className="p-6">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
