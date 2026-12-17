export default function Home() {
  return (
    <main className="grid min-h-dvh grid-rows-[auto_1fr_auto_auto] gap-8 p-5 sm:p-8 lg:p-12">
      <header className="flex items-baseline justify-between border-b border-line pb-4">
        <span className="font-display text-xl font-semibold tracking-tight">Alex Bati Home</span>
        <span className="text-xs uppercase tracking-[0.14em] text-muted">Reims</span>
      </header>

      <section className="max-w-4xl self-center">
        <p className="mb-6 inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.14em] text-muted">
          <span aria-hidden className="size-2 rounded-full bg-accent motion-safe:animate-pulse" />
          Chantier en cours
        </p>
        <h1 className="font-display text-[clamp(2.6rem,8vw,6.5rem)] leading-none font-normal tracking-tighter">
          Notre nouveau site
          <br />
          est en <em className="text-accent">rénovation</em>.
        </h1>
        <p className="mt-7 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
          Artisan de la rénovation à Reims et ses environs. Nous préparons un site
          pour vous présenter nos réalisations. Revenez très bientôt.
        </p>
      </section>

      <div aria-hidden className="h-0.5 overflow-hidden bg-line">
        <div className="h-full w-[35%] bg-accent motion-safe:animate-slide" />
      </div>

      <footer className="flex flex-wrap justify-between gap-2 text-xs text-muted">
        <span>© {new Date().getFullYear()} Alex Bati Home</span>
        <span>
          Site par{" "}
          <a
            href="https://lerolldesign.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-ink"
          >
            Leroll D+sign
          </a>
        </span>
      </footer>
    </main>
  );
}
