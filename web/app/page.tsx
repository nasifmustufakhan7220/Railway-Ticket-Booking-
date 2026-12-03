const ROUTE_STOPS = ["Dhaka", "Chattogram", "Cox's Bazar"] as const

export default function Page() {
  return (
    <main
      id="main-content"
      className="min-h-[calc(100svh-69px)] bg-rail-cream font-ui text-rail-ink lg:min-h-[calc(100svh-79px)]"
    >
      <section className="mx-auto w-full max-w-310 px-5 pt-16 pb-24 sm:px-8 sm:pt-20 lg:pt-28">
        <div className="max-w-2xl">
          <h1 className="font-display text-[2.75rem] leading-[1.06] font-semibold tracking-tight text-rail-forest sm:text-[3.5rem] lg:text-[4rem]">
            The country, connected by rail.
          </h1>
          <p className="mt-6 max-w-140 text-[1.0625rem] leading-8 text-rail-ink/75">
            Book intercity train tickets for journeys across Bangladesh, from
            the capital to the coast, the tea gardens, and the north.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="mt-16 max-w-2xl select-none sm:mt-20"
        >
          <div className="relative flex h-4 items-center justify-between">
            <span className="absolute inset-x-0 top-1.25 h-px bg-rail-forest/20" />
            <span className="absolute inset-x-0 bottom-1.25 h-px bg-rail-forest/20" />
            {ROUTE_STOPS.map((stop, index) => (
              <span
                key={stop}
                className={
                  index === 0
                    ? "relative size-2.25 rounded-full bg-rail-green ring-4 ring-rail-cream"
                    : "relative size-2.25 rounded-full border border-rail-green/50 bg-rail-cream ring-4 ring-rail-cream"
                }
              />
            ))}
          </div>
          <div className="mt-3 flex justify-between text-[0.75rem] leading-none text-rail-ink/70">
            {ROUTE_STOPS.map((stop) => (
              <span key={stop}>{stop}</span>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
