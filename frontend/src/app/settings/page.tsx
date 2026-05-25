import { ToneForm } from "@/components/settings/tone-form";
import { AppShell } from "@/components/shared/app-shell";

export default function SettingsPage() {
  return (
    <AppShell>
      <header className="mb-6">
        <h2 className="text-2xl font-semibold">Settings</h2>
        <p className="text-sm text-slate-600">Configure reply tone, auto-approval rules, and governance.</p>
      </header>
      <div className="space-y-4">
        <ToneForm />
        <section className="rounded-xl border border-slate-200 p-4">
          <h3 className="text-sm font-semibold">Google Business Profile</h3>
          <p className="mt-1 text-sm text-slate-600">Connect OAuth to sync and publish replies.</p>
          <button className="mt-3 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
            Connect Google
          </button>
        </section>
      </div>
    </AppShell>
  );
}
