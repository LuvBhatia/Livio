import { Link } from "react-router";
import ThemeSelector from "../components/ThemeSelector";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-base-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
        <header className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-primary text-primary-content font-bold text-xl">
              L
            </span>
            <span className="font-semibold text-lg sm:text-xl tracking-tight">
              Livio
            </span>
          </div>

          <div className="flex items-center gap-3">
            <ThemeSelector />
            <Link to="/login" className="btn btn-ghost btn-sm sm:btn-md">
              Log in
            </Link>
            <Link
              to="/signup"
              className="btn btn-primary btn-sm sm:btn-md shadow-md shadow-primary/30"
            >
              Get started
            </Link>
          </div>
        </header>

        <main className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <section className="space-y-6">
            <p className="badge badge-primary badge-outline text-xs sm:text-sm">
              Learn together, speak with confidence
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Find language partners.
              <br />
              <span className="text-primary">Practice in real time.</span>
            </h1>

            <p className="text-base sm:text-lg opacity-80 max-w-xl">
              Livio matches you with people learning your language, so you can
              chat, call, and grow together through immersive conversations.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/signup"
                className="btn btn-primary btn-md shadow-lg shadow-primary/30"
              >
                Start for free
              </Link>
              <Link
                to="/login"
                className="btn btn-outline btn-md border-base-300"
              >
                I already have an account
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 text-sm">
              <div>
                <p className="font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-success" />
                  Real-time calls
                </p>
                <p className="opacity-70">Video and audio powered by Stream.</p>
              </div>
              <div>
                <p className="font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Smart matching
                </p>
                <p className="opacity-70">
                  Match by language, level, and interests.
                </p>
              </div>
              <div>
                <p className="font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  Built-in chat
                </p>
                <p className="opacity-70">
                  Keep the conversation going between calls.
                </p>
              </div>
            </div>
          </section>

          <section className="hidden sm:block">
            <div className="mockup-window border bg-base-200 shadow-xl">
              <div className="bg-base-100 px-5 py-6 space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-semibold">Today&apos;s session</p>
                    <p className="text-xs opacity-70">
                      English ↔ Spanish · 45 min
                    </p>
                  </div>
                  <span className="badge badge-success badge-sm">
                    Live in 2 min
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="card bg-base-200 border border-base-300">
                    <div className="card-body p-3 space-y-2">
                      <p className="text-xs opacity-70">Next call</p>
                      <p className="font-semibold text-sm">Chat with Maria</p>
                      <p className="text-xs opacity-70">
                        Focus: travel, everyday life
                      </p>
                    </div>
                  </div>

                  <div className="card bg-primary/10 border border-primary/30">
                    <div className="card-body p-3 space-y-2">
                      <p className="text-xs opacity-70">Goal</p>
                      <p className="font-semibold text-sm">
                        3 conversations / week
                      </p>
                      <p className="text-xs opacity-70">
                        You&apos;re 1 call away from your goal!
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-2">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold uppercase tracking-wide opacity-60">
                      Recent partners
                    </p>
                    <span className="text-[10px] opacity-60">
                      Matched based on your profile
                    </span>
                  </div>

                  <div className="flex -space-x-2">
                    <div className="avatar placeholder">
                      <div className="w-8 rounded-full bg-primary text-primary-content text-xs">
                        EN
                      </div>
                    </div>
                    <div className="avatar placeholder">
                      <div className="w-8 rounded-full bg-secondary text-secondary-content text-xs">
                        ES
                      </div>
                    </div>
                    <div className="avatar placeholder">
                      <div className="w-8 rounded-full bg-accent text-accent-content text-xs">
                        FR
                      </div>
                    </div>
                    <div className="avatar placeholder">
                      <div className="w-8 rounded-full bg-neutral text-neutral-content text-xs">
                        JP
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 flex justify-end">
                  <span className="btn btn-primary btn-xs sm:btn-sm rounded-full">
                    Preview the app
                  </span>
                </div>
              </div>
            </div>
          </section>
        </main>

        <section className="grid md:grid-cols-3 gap-6">
          <div className="card bg-base-200 border border-base-300">
            <div className="card-body space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide opacity-60">
                01 · Create your profile
              </p>
              <h3 className="font-semibold text-lg">Tell us how you learn</h3>
              <p className="text-sm opacity-80">
                Choose your native and target languages, your level, and what you&apos;d
                like to practice: pronunciation, conversation, exams, or travel.
              </p>
            </div>
          </div>

          <div className="card bg-base-200 border border-base-300">
            <div className="card-body space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide opacity-60">
                02 · Match with partners
              </p>
              <h3 className="font-semibold text-lg">We find the right people</h3>
              <p className="text-sm opacity-80">
                Get a curated list of partners who speak your target language and want
                to learn yours, so every conversation is a win-win.
              </p>
            </div>
          </div>

          <div className="card bg-base-200 border border-base-300">
            <div className="card-body space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide opacity-60">
                03 · Call, chat, repeat
              </p>
              <h3 className="font-semibold text-lg">Build real speaking habits</h3>
              <p className="text-sm opacity-80">
                Use integrated chat and video calls to practice regularly and track your
                progress over time.
              </p>
            </div>
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Built for real learners, not just textbooks
            </h2>
            <p className="opacity-80 text-sm sm:text-base">
              Livio is designed around real conversations. It&apos;s the missing layer
              between grammar apps and actually speaking with confidence.
            </p>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-1">
                <p className="font-semibold">Focus on speaking</p>
                <p className="opacity-70">
                  Every feature is built to get you talking, not just tapping on
                  multiple-choice questions.
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold">Safe, friendly community</p>
                <p className="opacity-70">
                  Report and block tools plus verified accounts keep conversations safe.
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold">Any schedule</p>
                <p className="opacity-70">
                  Practice in 15-minute sprints or longer deep-dive sessions.
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold">Global partner pool</p>
                <p className="opacity-70">
                  Meet learners across time zones and cultures, in one place.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="card bg-base-200 border border-base-300">
              <div className="card-body space-y-3">
                <p className="text-sm italic opacity-90">
                  &quot;After a few weeks on Livio, I stopped translating in my head and
                  just started speaking. Having real partners changed everything for my
                  confidence.&quot;
                </p>
                <p className="text-sm font-semibold">— Alex, learning Spanish</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              <div className="space-y-1">
                <p className="text-2xl font-semibold">50+</p>
                <p className="opacity-70 text-xs">Languages practiced</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-semibold">24/7</p>
                <p className="opacity-70 text-xs">Global availability</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-semibold">∞</p>
                <p className="opacity-70 text-xs">Conversations to join</p>
              </div>
            </div>
          </div>
        </section>

        <footer className="pt-4 border-t border-base-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs opacity-70">
          <p>© {new Date().getFullYear()} Livio. Learn together, speak freely.</p>
          <div className="flex gap-4">
            <span>Privacy</span>
            <span>Terms</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;

