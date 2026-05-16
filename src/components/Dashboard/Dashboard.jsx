import { formatDate } from '../../utils/dateUtils.js';
import { useAppContext } from '../../context/AppContext.jsx';

const summaries = [
  { label: 'Total balance', field: 'total', color: 'bg-slate-900', icon: '📊' },
  { label: 'Casual leave', field: 'casual', color: 'bg-emerald-500', icon: '☀️' },
  { label: 'Sick leave', field: 'sick', color: 'bg-cyan-500', icon: '🤒' },
  { label: 'Other leave', field: 'other', color: 'bg-purple-500', icon: '📅' },
];

export default function Dashboard() {
  const { leaveBalance, summary, holidays, activities, requests } = useAppContext();

  return (
    <div className="space-y-8">
      <section>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Dashboard</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Overview</h2>
          </div>
          <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 shadow-sm">
            <p className="text-sm text-slate-500 dark:text-slate-400">Pending requests</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">{summary.pending}</p>
          </div>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaries.map((item) => (
          <div key={item.field} className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-3xl ${item.color} text-white`}>
                <span className="text-xl">{item.icon}</span>
              </div>
              <span className="rounded-full bg-slate-100 dark:bg-slate-700 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-300">
                {item.label}
              </span>
            </div>
            <p className="mt-6 text-4xl font-semibold text-slate-900 dark:text-white">{leaveBalance[item.field]}</p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Available days</p>
          </div>
        ))}
      </section>
      <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Leave request trends</h3>
            <span className="text-sm text-slate-500 dark:text-slate-400">This month</span>
          </div>
          <div className="mt-8 space-y-5">
            {['Pending', 'Approved', 'Rejected'].map((status) => {
              const count = requests.filter((request) => request.status === status).length;
              const value = status === 'Pending' ? 60 : status === 'Approved' ? 80 : 40;
              return (
                <div key={status} className="space-y-2">
                  <div className="flex items-center justify-between text-sm font-medium text-slate-700 dark:text-slate-300">
                    <span>{status}</span>
                    <span>{count} requests</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                    <div className={`h-full rounded-full ${status === 'Pending' ? 'bg-amber-500' : status === 'Approved' ? 'bg-emerald-500' : 'bg-rose-500'}`} style={{ width: `${value}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Upcoming holidays</h3>
            <span className="text-sm text-slate-500 dark:text-slate-400">Next 3</span>
          </div>
          <div className="mt-6 space-y-4">
            {holidays.slice(0, 3).map((holiday) => (
              <div key={holiday.id} className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700 px-4 py-4">
                <p className="font-semibold text-slate-900 dark:text-white">{holiday.name}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{formatDate(holiday.date)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent activity</h3>
          <div className="mt-6 space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-700 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-slate-900 dark:text-white">{activity.title}</p>
                  <span className="rounded-full bg-slate-100 dark:bg-slate-600 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 dark:text-slate-200">
                    {activity.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{activity.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
