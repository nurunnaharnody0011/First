export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <header className="mb-16">
          <p className="text-sm uppercase tracking-[0.4em] text-sky-600">
            Portfolio
          </p>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Hi, I’m Nurunnahar. I build modern web experiences.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300">
            I’m a frontend developer focused on creating clean, accessible, and
            responsive applications using Next.js, React, and Tailwind CSS.
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.85fr]">
          <section className="space-y-12">
            <div className="space-y-4 rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-lg shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900/85 dark:shadow-none">
              <h2 className="text-2xl font-semibold">Featured Projects</h2>
              <p className="text-slate-600 dark:text-slate-400">
                Practical work that showcases thoughtful design, smooth
                interactions, and real business value.
              </p>
              <div className="space-y-6 pt-6">
                <article className="rounded-3xl border border-slate-200 p-6 transition hover:border-sky-500/40 hover:shadow-xl dark:border-slate-800 dark:bg-slate-950">
                  <h3 className="text-xl font-semibold">Marketing Dashboard</h3>
                  <p className="mt-3 text-slate-600 dark:text-slate-400">
                    Built an analytics dashboard with charts, filters, and data
                    summaries to help teams monitor campaign performance.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                      Next.js
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                      Tailwind
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                      Chart.js
                    </span>
                  </div>
                </article>
                <article className="rounded-3xl border border-slate-200 p-6 transition hover:border-sky-500/40 hover:shadow-xl dark:border-slate-800 dark:bg-slate-950">
                  <h3 className="text-xl font-semibold">E-commerce Landing</h3>
                  <p className="mt-3 text-slate-600 dark:text-slate-400">
                    Crafted a high-conversion landing page with responsive
                    layout, product highlights, and fast interactions.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                      React
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                      CSS
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                      Accessibility
                    </span>
                  </div>
                </article>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-lg shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900/85 dark:shadow-none">
              <h2 className="text-2xl font-semibold">About Me</h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400 leading-7">
                I enjoy solving real problems with elegant interfaces and
                reliable code. My work focuses on performance, accessibility,
                and creating delightful experiences across devices.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm uppercase tracking-[0.25em] text-slate-500">
                    Location
                  </h3>
                  <p className="mt-2 text-slate-700 dark:text-slate-200">
                    Dhaka, Bangladesh
                  </p>
                </div>
                <div>
                  <h3 className="text-sm uppercase tracking-[0.25em] text-slate-500">
                    Focus
                  </h3>
                  <p className="mt-2 text-slate-700 dark:text-slate-200">
                    Web apps, UI, performance
                  </p>
                </div>
              </div>
            </div>
          </section>

          <aside className="space-y-8">
            <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-lg shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900/85 dark:shadow-none">
              <h2 className="text-2xl font-semibold">Skills</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "Next.js",
                  "React",
                  "JavaScript",
                  "TypeScript",
                  "Tailwind CSS",
                  "Responsive Design",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center justify-center rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-lg shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900/85 dark:shadow-none">
              <h2 className="text-2xl font-semibold">Contact</h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400 leading-7">
                Interested in collaborating? Reach out and let’s build something
                great together.
              </p>
              <div className="mt-6 space-y-3 text-sm text-slate-700 dark:text-slate-200">
                <p>
                  <strong>Email:</strong>{" "}
                  <a
                    className="text-sky-600 hover:underline"
                    href="mailto:hello@example.com"
                  >
                    hello@example.com
                  </a>
                </p>
                <p>
                  <strong>LinkedIn:</strong>{" "}
                  <a
                    className="text-sky-600 hover:underline"
                    href="https://www.linkedin.com/"
                  >
                    linkedin.com/in/yourname
                  </a>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
