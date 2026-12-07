import { Line, delay } from "./Line"

export function Hero() {
  return (
    <div className="pt-[7.5rem] pb-14">
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16 items-end">
        <div>
          <h1 id="hero-heading" data-intro="lines" style={delay(120)} className="h-display text-[clamp(3.6rem,9.2vw,6.8rem)]">
            <Line index={0}>Good reads.</Line>
            <Line index={1}>Great takes.</Line>
          </h1>
        </div>
        <div data-intro style={delay(520)} className="pb-3">
          <p className="text-[0.9375rem] leading-[1.6] text-lp-body max-w-[26rem]">
            For people who read more than they post. Threadda finds the arguable angle in what you&apos;ve read and drafts it in your own voice, for LinkedIn first.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href="#early"
              className="lp-hover lp-press inline-flex items-center gap-2 rounded-full bg-lp-blue hover:bg-lp-blue-700 text-white pl-6 pr-2 py-2 text-[0.8125rem] font-semibold"
            >
              Join the waitlist
              <span aria-hidden="true" className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/20"><span className="lp-turn">↗</span></span>
            </a>
            <a href="#how" className="lp-hover text-[0.8438rem] text-lp-body hover:text-lp-ink underline underline-offset-4 decoration-lp-ink/25">
              See how it works
            </a>
          </div>
          <p className="mt-4 text-[0.8125rem] text-lp-muted">Invite-only. We open in small waves and email you once when it&apos;s your turn.</p>
        </div>
      </div>
    </div>
  )
}
