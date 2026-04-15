import { Link } from 'react-router-dom';
import { Vote, Trophy, ShieldCheck, ArrowRight } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { useAuth } from '../context/AuthContext';

const cards = [
  {
    title: 'Live Elections',
    description: 'Browse active and upcoming elections and cast your ballot.',
    icon: Vote,
    link: '/elections',
  },
  {
    title: 'Election Results',
    description: 'Track real-time vote counts, winners, and percentages.',
    icon: Trophy,
    link: '/results',
  },
  {
    title: 'Secure Process',
    description: 'JWT-protected endpoints and one-vote-per-election integrity.',
    icon: ShieldCheck,
    link: '/elections',
  },
];

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <AppLayout>
      <section className="animate-rise rounded-2xl bg-gradient-to-r from-slate-900 to-slate-700 p-8 text-white shadow-xl">
        <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Welcome</p>
        <h2 className="mt-2 font-heading text-3xl font-bold">Hello, {user?.name}</h2>
        <p className="mt-3 max-w-xl text-slate-200">
          Your verified dashboard to vote securely and monitor election outcomes with clarity.
        </p>
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-3">
        {cards.map(({ title, description, icon: Icon, link }, idx) => (
          <Link
            key={title}
            to={link}
            className="animate-rise rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-glow"
            style={{ animationDelay: `${idx * 80}ms` }}
          >
            <Icon className="text-emerald-600" />
            <h3 className="mt-3 font-heading text-lg font-semibold text-slate-900">{title}</h3>
            <p className="mt-2 text-sm text-slate-600">{description}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm text-emerald-700">
              Explore <ArrowRight size={16} />
            </span>
          </Link>
        ))}
      </section>
    </AppLayout>
  );
};

export default Dashboard;
