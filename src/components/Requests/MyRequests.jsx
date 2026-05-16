import { useMemo, useState } from 'react';
import { formatDate, formatStatus } from '../../utils/dateUtils.js';
import { useAppContext } from '../../context/AppContext.jsx';

const statusOptions = ['All', 'Pending', 'Approved', 'Rejected', 'Cancelled'];

export default function MyRequests() {
  const { requests } = useAppContext();
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesStatus = statusFilter === 'All' || request.status === statusFilter;
      const matchesSearch = `${request.type} ${request.reason}`.toLowerCase().includes(search.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [requests, search, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">My requests</h2>
            <p className="mt-2 text-sm text-slate-500">Review your leave history, filter by status, and search requests.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="search"
              placeholder="Search requests"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        {filteredRequests.map((request) => (
          <div key={request.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-500">{request.type}</p>
                <h3 className="text-xl font-semibold text-slate-900">{formatDate(request.startDate)} — {formatDate(request.endDate)}</h3>
              </div>
              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${formatStatus(request.status)}`}>
                {request.status}
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Duration</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{request.duration} days</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Submitted</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{formatDate(request.submittedAt)}</p>
              </div>
            </div>
            <div className="mt-4 rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-700">Reason</p>
              <p className="mt-2 text-sm text-slate-600">{request.reason}</p>
            </div>
          </div>
        ))}
      </div>
      {filteredRequests.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
          No requests match your search. Try a different keyword or filter.
        </div>
      ) : null}
    </div>
  );
}
