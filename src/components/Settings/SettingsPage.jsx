export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Settings</h2>
        <p className="mt-2 text-sm text-slate-500">Manage your profile preferences and notification settings.</p>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="text-lg font-semibold text-slate-900">Profile</h3>
            <p className="mt-3 text-sm text-slate-600">Update your personal information and review your account details.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="text-lg font-semibold text-slate-900">Notifications</h3>
            <p className="mt-3 text-sm text-slate-600">Control alerts for leave approval, reminders, and system updates.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
