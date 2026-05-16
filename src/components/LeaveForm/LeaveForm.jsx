import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAppContext } from '../../context/AppContext.jsx';
import { getLeaveDuration, formatDate } from '../../utils/dateUtils.js';

const leaveOptions = ['Casual Leave', 'Sick Leave', 'Other Leave'];

export default function LeaveForm() {
  const { requests, leaveBalance, submitLeave, showToast } = useAppContext();
  const [attachmentName, setAttachmentName] = useState('');
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm({ defaultValues: { leaveType: 'Casual Leave', halfDay: false } });

  const watchStart = watch('startDate');
  const watchEnd = watch('endDate');
  const watchType = watch('leaveType');
  const watchHalfDay = watch('halfDay');

  const duration = useMemo(() => {
    if (!watchStart || !watchEnd) return 0;
    return getLeaveDuration(watchStart, watchEnd, watchHalfDay);
  }, [watchEnd, watchHalfDay, watchStart]);

  const remaining = useMemo(() => {
    if (watchType === 'Casual Leave') return leaveBalance.casual;
    if (watchType === 'Sick Leave') return leaveBalance.sick;
    return leaveBalance.other;
  }, [leaveBalance, watchType]);

  const existingOverlap = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    return requests.some((request) => {
      if (request.status === 'Rejected' || request.status === 'Cancelled') return false;
      const existingStart = new Date(request.startDate);
      const existingEnd = new Date(request.endDate);
      return start <= existingEnd && end >= existingStart;
    });
  };

  const onSubmit = async (values) => {
    if (existingOverlap(values.startDate, values.endDate)) {
      showToast('Selected dates overlap an existing request.', 'error');
      return;
    }
    await submitLeave({ ...values, attachmentName, halfDay: Boolean(values.halfDay) });
    reset({ leaveType: 'Casual Leave', reason: '', startDate: '', endDate: '', halfDay: false });
    setAttachmentName('');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Apply for leave</h2>
        <p className="mt-2 text-sm text-slate-500">Submit your leave request and get faster approval tracking.</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Leave type
              <select
                {...register('leaveType', { required: 'Leave type is required' })}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
              >
                {leaveOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              {errors.leaveType && <p className="text-sm text-rose-600">{errors.leaveType.message}</p>}
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Half-day?
              <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
                <input type="checkbox" {...register('halfDay')} className="h-5 w-5 rounded border-slate-300 text-slate-900 focus:ring-slate-900" />
                <span className="text-sm text-slate-700">Reserve half-day</span>
              </div>
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Start date
              <input
                type="date"
                {...register('startDate', { required: 'Start date required' })}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
              />
              {errors.startDate && <p className="text-sm text-rose-600">{errors.startDate.message}</p>}
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              End date
              <input
                type="date"
                {...register('endDate', {
                  required: 'End date required',
                  validate: (value) => {
                    if (!watchStart || !value) return true;
                    return new Date(value) >= new Date(watchStart) || 'End date must not be before start date';
                  },
                })}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
              />
              {errors.endDate && <p className="text-sm text-rose-600">{errors.endDate.message}</p>}
            </label>
          </div>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Reason
            <textarea
              rows="5"
              {...register('reason', { required: 'Reason is required', minLength: { value: 10, message: 'Enter at least 10 characters' } })}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
            />
            {errors.reason && <p className="text-sm text-rose-600">{errors.reason.message}</p>}
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Attachment
            <input
              type="file"
              accept="image/*,.pdf,.doc,.docx"
              onChange={(e) => setAttachmentName(e.target.files?.[0]?.name || '')}
              className="block w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-2 text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
            />
            {attachmentName ? <p className="text-sm text-slate-500">Selected: {attachmentName}</p> : <p className="text-sm text-slate-400">Optional</p>}
          </label>
          {existingOverlap(watchStart, watchEnd) && watchStart && watchEnd ? (
            <p className="rounded-3xl bg-rose-50 px-4 py-3 text-sm text-rose-700">This period overlaps an existing leave request.</p>
          ) : null}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">Duration</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">{duration || '-'}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">Remaining</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">{remaining}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">Range</p>
              <p className="mt-2 text-slate-500">{watchStart && watchEnd ? `${formatDate(watchStart)} - ${formatDate(watchEnd)}` : 'Select dates'}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <div className="space-y-4">
            <div className="rounded-3xl bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-700">Quick summary</p>
              <p className="mt-3 text-lg font-semibold text-slate-900">{watchType}</p>
              <p className="mt-2 text-sm text-slate-500">Choose your leave type and submit the request for approval.</p>
            </div>
            <div className="rounded-3xl bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-700">Balance details</p>
              <div className="mt-4 space-y-3 text-sm text-slate-600">
                <p>Casual: {leaveBalance.casual}</p>
                <p>Sick: {leaveBalance.sick}</p>
                <p>Other: {leaveBalance.other}</p>
              </div>
            </div>
          </div>
          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Submit request
          </button>
        </div>
      </form>
    </div>
  );
}
