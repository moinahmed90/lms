import { useMemo } from 'react';
import { useAppContext } from '../../context/AppContext.jsx';

const departments = [
  { name: 'Engineering', used: 14, total: 30 },
  { name: 'Sales', used: 10, total: 24 },
  { name: 'HR', used: 8, total: 18 },
];

export default function Reports() {
  const { requests, teamRequests, leaveBalance } = useAppContext();

  const monthlyCount = useMemo(() => {
    return requests.filter((request) => new Date(request.submittedAt).getMonth() === new Date().getMonth()).length;
  }, [requests]);

  const exportCsv = () => {
    const rows = [['Employee', 'Type', 'Start date', 'End date', 'Duration', 'Status']];
    teamRequests.forEach((item) => rows.push([item.employee, item.type, item.startDate, item.endDate, item.duration.toString(), item.status]));
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'team-leave-report.csv';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Reports & analytics</h2>
            <p className="mt-2 text-sm text-slate-500">Track monthly usage, team patterns, and department statistics.</p>
          </div>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center justify-center rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Export CSV
          </button>
        </div>
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Monthly reports</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{monthlyCount}</p>
          <p className="mt-2 text-sm text-slate-500">requests submitted this month.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Active team requests</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{teamRequests.length}</p>
          <p className="mt-2 text-sm text-slate-500">current records in approval queue.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Current total balance</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{leaveBalance.total}</p>
          <p className="mt-2 text-sm text-slate-500">available leave days remaining.</p>
        </div>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">Department-wise leave usage</h3>
        <div className="mt-6 space-y-4">
          {departments.map((item) => (
            <div key={item.name} className="space-y-2">
              <div className="flex items-center justify-between text-sm font-medium text-slate-700">
                <span>{item.name}</span>
                <span>{item.used}/{item.total} days</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-slate-900" style={{ width: `${(item.used / item.total) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
