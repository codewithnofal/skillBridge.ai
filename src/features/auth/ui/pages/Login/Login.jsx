import {
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
  Bot,
  Target,
  Check,
} from "lucide-react";

export default function Login() {
  return (
    <main className="min-h-screen w-full bg-background lg:flex">
      {/* LEFT — product story (40%) */}
      <section className="w-full border-b border-border px-6 py-10 sm:px-10 lg:w-2/5 lg:border-b-0 lg:border-r lg:px-14 lg:py-16">
        <div className="mx-auto flex h-full max-w-md flex-col justify-center lg:max-w-none">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles size={16} />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-foreground">
              SkillBridge <span className="text-primary">AI</span>
            </span>
          </div>

          <h1 className="mt-10 font-display text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl">
            Learn Smarter.
            <br />
            Build Faster.
            <br />
            Get Hired.
          </h1>

          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
            Your AI mentor that creates personalized learning roadmaps, tracks
            your progress and helps you become job-ready.
          </p>

          {/* Learning progress preview */}
          <div className="mt-10 hidden rounded-2xl border border-border bg-card p-5 shadow-soft lg:block">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-foreground">
                Frontend Developer Journey
              </p>
              <span className="rounded-full bg-success-soft px-2.5 py-0.5 text-xs font-medium text-success">
                Active
              </span>
            </div>

            <div className="mt-5 flex items-end justify-between">
              <span className="text-xs uppercase tracking-wide text-muted-foreground">
                Progress
              </span>
              <span className="font-display text-2xl font-semibold text-foreground">
                42%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
              <div className="h-full w-[42%] rounded-full bg-primary" />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-background p-3">
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  Current module
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  JavaScript
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background p-3">
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  Next module
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  React
                </p>
              </div>
            </div>
          </div>

          {/* Feature cards */}
          <div className="mt-4 hidden gap-3 lg:grid lg:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-3 shadow-soft">
              <Target size={15} className="text-primary" />
              <p className="mt-2 text-xs font-medium text-foreground">
                AI Roadmaps
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-3 shadow-soft">
              <Bot size={15} className="text-primary" />
              <p className="mt-2 text-xs font-medium text-foreground">
                AI Mentor
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-3 shadow-soft">
              <Check size={15} className="text-success" />
              <p className="mt-2 text-xs font-medium text-foreground">
                Daily Goals
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RIGHT — auth card (60%) */}
      <section className="flex w-full items-center justify-center px-6 py-12 lg:w-3/5 lg:py-16">
        <div className="w-full max-w-[430px] rounded-2xl border border-border bg-card p-7 shadow-card sm:p-9">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Welcome Back
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Continue your learning journey.
          </p>

          <div className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="email"
                className="text-sm font-medium text-foreground"
              >
                Email
              </label>
              <div className="relative mt-1.5">
                <Mail
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-xl border border-input bg-background pl-10 pr-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-4 focus:ring-ring"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-foreground"
                >
                  Password
                </label>
                <a
                  href="#"
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative mt-1.5">
                <Lock
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="h-11 w-full rounded-xl border border-input bg-background pl-10 pr-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-4 focus:ring-ring"
                />
              </div>
            </div>

            <button
              type="button"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-medium text-primary-foreground shadow-soft hover:bg-primary-hover"
            >
              Sign In
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              or
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <button
            type="button"
            className="flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-border bg-card text-sm font-medium text-foreground hover:bg-secondary"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.5 12.3c0-.9-.1-1.5-.2-2.2H12v4.1h6.6c-.1 1.1-.8 2.8-2.4 3.9l3.7 2.9c2.2-2 3.6-5 3.6-8.7z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.9-5l-3.8 2.9C3.3 21.3 7.3 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.1 14.4c-.3-.8-.4-1.6-.4-2.4s.2-1.7.4-2.4L1.3 6.6C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l3.8-3z"
              />
              <path
                fill="#EA4335"
                d="M12 4.8c2.2 0 3.8.9 4.7 1.8l3.4-3.3C18 1.2 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l3.8 3c1-2.9 3.7-4.8 6.9-4.8z"
              />
            </svg>
            Continue with Google
          </button>

          <p className="mt-7 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <a href="#" className="font-medium text-primary hover:underline">
              Create Account
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
