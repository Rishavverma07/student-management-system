function Settings() {
  return (
    <main className="space-y-6">
      <section>
        <p className="text-sm font-medium text-emerald-700">Preferences</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
          Settings
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Frontend-only settings preview for the admin dashboard.
        </p>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="font-semibold text-slate-950">Theme</p>
            <p className="mt-1 text-sm text-slate-500">
              White and emerald professional admin theme.
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="font-semibold text-slate-950">Data Source</p>
            <p className="mt-1 text-sm text-slate-500">
              Local React state, ready for future API integration.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Settings
