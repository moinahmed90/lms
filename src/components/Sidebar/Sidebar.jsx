import { NavLink } from 'react-router-dom';
import {
  ChartBarIcon,
  DocumentTextIcon,
  ArrowRightOnRectangleIcon,
  Cog6ToothIcon,
  CheckCircleIcon,
  FolderPlusIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';

const menu = [
  { name: 'Dashboard', to: '/', icon: ChartBarIcon },
  { name: 'Apply Leave', to: '/apply', icon: FolderPlusIcon },
  { name: 'My Requests', to: '/requests', icon: DocumentTextIcon },
  { name: 'Team Approvals', to: '/approvals', icon: UsersIcon },
  { name: 'Reports', to: '/reports', icon: CheckCircleIcon },
  { name: 'Settings', to: '/settings', icon: Cog6ToothIcon },
  { name: 'Logout', to: '/logout', icon: ArrowRightOnRectangleIcon },
];

export default function Sidebar({ open, onClose }) {
  return (
    <aside className={`fixed inset-y-0 left-0 z-30 w-72 overflow-y-auto border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-transform duration-300 md:static md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'} md:block`}>
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-6 py-5 md:hidden">
        <div>
          <p className="text-lg font-semibold text-slate-900 dark:text-white">Leave Management System</p>
        </div>
        <button className="text-slate-600 dark:text-slate-400" onClick={onClose} type="button">
          Close
        </button>
      </div>
      <div className="px-6 py-8">
        <div className="mb-10">
          <p className="text-2xl font-bold text-slate-900 dark:text-white">Leave Management System</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Streamline approvals and requests</p>
        </div>
        <nav className="space-y-1">
          {menu.map((item) => (
            <NavLink
              key={item.name}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition ${
                  isActive ? 'bg-slate-900 dark:bg-slate-700 text-white shadow-soft' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`
              }
              onClick={onClose}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
}
