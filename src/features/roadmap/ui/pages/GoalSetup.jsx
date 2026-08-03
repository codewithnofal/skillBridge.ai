import {
  Code2,
  Server,
  Layers,
  Smartphone,
  CloudCog,
  Palette,
  Check,
  ArrowRight,
} from "lucide-react";

export default function GoalSetup() {
  return (
    <main className="min-h-screen w-full bg-background px-6 py-10 sm:px-10 lg:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Step 1 of 5
          </p>
          <div className="mt-3 flex gap-1.5">
            <span className="h-1.5 flex-1 rounded-full bg-primary" />
            <span className="h-1.5 flex-1 rounded-full bg-secondary" />
            <span className="h-1.5 flex-1 rounded-full bg-secondary" />
            <span className="h-1.5 flex-1 rounded-full bg-secondary" />
            <span className="h-1.5 flex-1 rounded-full bg-secondary" />
          </div>
        </div>

        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          What&apos;s your career goal?
        </h1>
        <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
          Pick the path you want to master. We&apos;ll build a personalized
          roadmap around it.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <button
            type="button"
            className="relative flex flex-col items-start rounded-2xl border border-border bg-card p-5 text-left shadow-soft transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
              <Code2 size={20} />
            </span>
            <span className="mt-4 font-display text-sm font-semibold text-foreground">
              Frontend Developer
            </span>
            <span className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Build beautiful, interactive user interfaces.
            </span>
          </button>

          <button
            type="button"
            className="relative flex flex-col items-start rounded-2xl border border-border bg-card p-5 text-left shadow-soft transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
              <Server size={20} />
            </span>
            <span className="mt-4 font-display text-sm font-semibold text-foreground">
              Backend Developer
            </span>
            <span className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Power apps with scalable APIs and databases.
            </span>
          </button>

          <button
            type="button"
            aria-pressed="true"
            className="relative flex flex-col items-start rounded-2xl border border-primary bg-primary/5 p-5 text-left shadow-soft transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <span className="absolute right-4 top-4 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check size={12} strokeWidth={3} />
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Layers size={20} />
            </span>
            <span className="mt-4 font-display text-sm font-semibold text-foreground">
              Full Stack Developer
            </span>
            <span className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Ship complete products from database to browser.
            </span>
          </button>

          <button
            type="button"
            className="relative flex flex-col items-start rounded-2xl border border-border bg-card p-5 text-left shadow-soft transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
              <Smartphone size={20} />
            </span>
            <span className="mt-4 font-display text-sm font-semibold text-foreground">
              Mobile App Developer
            </span>
            <span className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Create apps for iOS and Android devices.
            </span>
          </button>

          <button
            type="button"
            className="relative flex flex-col items-start rounded-2xl border border-border bg-card p-5 text-left shadow-soft transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
              <CloudCog size={20} />
            </span>
            <span className="mt-4 font-display text-sm font-semibold text-foreground">
              DevOps Engineer
            </span>
            <span className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Automate infrastructure and deployments.
            </span>
          </button>

          <button
            type="button"
            className="relative flex flex-col items-start rounded-2xl border border-border bg-card p-5 text-left shadow-soft transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
              <Palette size={20} />
            </span>
            <span className="mt-4 font-display text-sm font-semibold text-foreground">
              UI/UX Designer
            </span>
            <span className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Design intuitive, user-centered experiences.
            </span>
          </button>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
          <button
            type="button"
            disabled
            className="h-11 rounded-xl border border-border bg-card px-5 text-sm font-medium text-muted-foreground opacity-50 shadow-soft"
          >
            Previous
          </button>
          <button
            type="button"
            className="flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground shadow-soft hover:bg-primary-hover"
          >
            Next
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </main>
  );
}
