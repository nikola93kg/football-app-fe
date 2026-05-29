import { Link } from 'react-router-dom';
import { Trophy, Users, User, Settings, Activity } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';

const adminCards = [
  {
    to: '/competitions',
    label: 'Manage Competitions',
    description: 'Create, edit and archive competitions',
    icon: Trophy,
    color: 'text-blue-400 bg-blue-900/30',
  },
  {
    to: '/teams',
    label: 'Manage Teams',
    description: 'Add and update team information',
    icon: Users,
    color: 'text-emerald-400 bg-emerald-900/30',
  },
  {
    to: '/players',
    label: 'Manage Players',
    description: 'Register players and update squads',
    icon: User,
    color: 'text-purple-400 bg-purple-900/30',
  },
  {
    to: '#',
    label: 'Live Match Entry',
    description: 'Record goals, cards, and substitutions in real time',
    icon: Activity,
    color: 'text-red-400 bg-red-900/30',
  },
  {
    to: '#',
    label: 'Settings',
    description: 'Configure seasons, rounds, and rules',
    icon: Settings,
    color: 'text-yellow-400 bg-yellow-900/30',
  },
];

export default function AdminPage() {
  return (
    <div>
      <PageHeader
        title="Admin"
        subtitle="League management console"
        badge={
          <span className="rounded-full bg-yellow-900/40 px-2 py-0.5 text-xs font-semibold text-yellow-400">
            Beta
          </span>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {adminCards.map(({ to, label, description, icon: Icon, color }) => (
          <Link
            key={label}
            to={to}
            className="group rounded-xl border border-gray-800 bg-gray-900 p-5 hover:border-gray-700 transition-colors"
          >
            <div className={`mb-4 inline-flex rounded-lg p-2.5 ${color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-white group-hover:text-blue-300 transition-colors">
              {label}
            </h3>
            <p className="mt-1 text-sm text-gray-400">{description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
