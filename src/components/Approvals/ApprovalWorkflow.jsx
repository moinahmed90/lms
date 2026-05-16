import { useMemo, useState } from 'react';
import { useAppContext } from '../../context/AppContext.jsx';
import { formatDate, formatStatus } from '../../utils/dateUtils.js';

export default function ApprovalWorkflow() {
  const { teamRequests, approveRequest } = useAppContext();
  const [commentMap, setCommentMap] = useState({});

  const pendingRequests = useMemo(() => teamRequests.filter((item) => item.status === 'Pending'), [teamRequests]);

  const handleAction = (id, status) => {
    approveRequest(id, status, commentMap[id] || 'Reviewed.');
    setCommentMap((prev) => ({ ...prev, [id]: '' }));
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Team approvals</h2>
        <p className="mt-2 text-sm text-slate-500">Review requests from your team and respond with comments.</p>
      </div>
      <div className="grid gap-4">
        {teamRequests.map((request) => (
          <div key={request.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-500">{request.employee}</p>
                <h3 className="text-xl font-semibold text-slate-900">{request.type}</h3>
                <p className="text-sm text-slate-500">{formatDate(request.startDate)} — {formatDate(request.endDate)}</p>
              </div>
              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${formatStatus(request.status)}`}>
                {request.status}
              </span>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Duration</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{request.duration} day(s)</p>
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
            <div className="mt-4 space-y-4">
              {request.status === 'Pending' ? (
                <>
                  <textarea
                    value={commentMap[request.id] || ''}
                    onChange={(e) => setCommentMap((prev) => ({ ...prev, [request.id]: e.target.value }))}
                    placeholder="Add approval comment"
                    className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
                    rows="3"
                  />
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      className="rounded-3xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
                      onClick={() => handleAction(request.id, 'Approved')}
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      className="rounded-3xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-500"
                      onClick={() => handleAction(request.id, 'Rejected')}
                    >
                      Reject
                    </button>
                  </div>
                </>
              ) : (
                <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600">
                  <p className="font-medium text-slate-700">Manager comment</p>
                  <p className="mt-2">{request.managerComment || 'No comment provided.'}</p>
                  <p className="mt-2 text-sm text-slate-500">Reviewed at {request.reviewedAt ? formatDate(request.reviewedAt) : 'pending'}</p>
                </div>
              )}
            </div>
          </div>
        ))}
        {pendingRequests.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
            No pending team requests at the moment.
          </div>
        ) : null}
      </div>
    </div>
  );
}
