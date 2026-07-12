import {
  FiBarChart2,
  FiBookOpen,
  FiCheckCircle,
  FiShield,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi'

function AuthLayout({ eyebrow, title, description, children }) {
  const featureCards = [
    { title: 'Records', subtitle: 'Students', icon: FiShield },
    { title: 'Status', subtitle: 'Active tracking', icon: FiTrendingUp },
    { title: 'Reports', subtitle: 'Academic charts', icon: FiBarChart2 },
  ]

  return (
    <main className="min-h-screen overflow-hidden bg-[#eef5f1]">
      <section className="grid min-h-screen lg:h-screen lg:grid-cols-[1.15fr_1fr]">
        <div className="relative flex min-h-[52vh] overflow-hidden bg-[radial-gradient(circle_at_70%_28%,rgba(16,185,129,0.12),transparent_28%),linear-gradient(135deg,#052e2b_0%,#07111f_48%,#020617_100%)] px-6 py-8 text-white sm:px-10 lg:h-screen lg:min-h-0 lg:items-start lg:py-10">
          <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl" />

          <div className="relative flex h-full w-full max-w-4xl flex-col justify-center">
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-xl bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-950/30">
                <FiBookOpen aria-hidden="true" />
              </span>
              <div>
                <p className="text-3xl font-semibold leading-none text-white">
                  StudentMS
                </p>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-emerald-200">
                  Academic operations suite
                </p>
              </div>
            </div>

            <div className="mt-12 max-w-3xl lg:mt-14">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-emerald-100 ring-1 ring-white/15">
                <FiShield aria-hidden="true" />
                Secure Student Administration
              </p>
              <h1 className="mt-6 text-4xl font-bold leading-tight tracking-normal text-white sm:text-5xl xl:text-6xl">
                Run students, departments, status, and reports from one focused
                dashboard.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
                Built for academic admins who need a clean workspace for daily
                operations, student tracking, and portfolio-ready management
                flows.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {featureCards.map((feature) => {
                const Icon = feature.icon

                return (
                  <article
                    className="rounded-xl border border-white/10 bg-white/10 p-5 shadow-sm backdrop-blur"
                    key={feature.title}
                  >
                    <Icon className="text-emerald-300" aria-hidden="true" />
                    <p className="mt-5 text-2xl font-semibold text-white">
                      {feature.title}
                    </p>
                    <p className="text-sm font-medium text-slate-300">
                      {feature.subtitle}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex min-h-[48vh] items-start justify-center bg-[linear-gradient(135deg,#f8fffb_0%,#eef7f1_100%)] px-6 py-8 sm:px-10 lg:h-screen lg:min-h-0 lg:items-center lg:py-0">
          <div className="w-full max-w-xl">
            <div className="mb-5 flex items-center gap-4 rounded-lg border border-emerald-100 bg-white p-4 shadow-sm shadow-emerald-950/5">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
                <FiUsers aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold text-slate-950">Admin access</p>
                <p className="text-sm text-slate-500">
                  Manage your student workspace securely.
                </p>
              </div>
            </div>

            <section className="rounded-xl bg-white p-6 shadow-2xl shadow-slate-950/10 sm:p-7">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                <FiCheckCircle className="text-emerald-700" aria-hidden="true" />
                {eyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-semibold text-slate-950">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {description}
              </p>
              <div className="mt-6">{children}</div>
            </section>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AuthLayout
