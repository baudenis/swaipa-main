import Image from "next/image";

const CLOTHING_PORTAL_URL = "https://rubai.swaipa.lt";

export default function Home() {
  return (
    <main className="relative flex min-h-svh flex-col overflow-hidden bg-[#070908] px-5 text-[#f6f0e8]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_43%,rgba(157,72,99,0.2),transparent_28rem),radial-gradient(circle_at_18%_72%,rgba(58,91,76,0.1),transparent_30rem),linear-gradient(140deg,#070908_0%,#0d0c0e_48%,#080a09_100%)]"
      />

      <section className="relative z-10 flex flex-1 flex-col items-center justify-center py-8 sm:py-10">
        <a
          href={CLOTHING_PORTAL_URL}
          className="portal group relative isolate block aspect-[0.62] w-[clamp(17rem,39vw,28rem)] rounded-[50%] outline-none"
          aria-label="Atidaryti Swaipa drabužių išpardavimų portalą"
        >
          <span aria-hidden="true" className="portal-glow" />
          <span aria-hidden="true" className="portal-ring portal-ring-outer" />
          <span aria-hidden="true" className="portal-ring portal-ring-inner" />
          <span aria-hidden="true" className="portal-particle portal-particle-one" />
          <span aria-hidden="true" className="portal-particle portal-particle-two" />
          <span aria-hidden="true" className="portal-particle portal-particle-three" />

          <span className="portal-frame absolute inset-0 block overflow-hidden rounded-[50%] p-2.5 sm:p-3">
            <span className="portal-window relative block h-full w-full overflow-hidden rounded-[50%]">
              <Image
                src="/rubine-clothing-rail.svg"
                alt="Drabužiai ant pakabų"
                width={1500}
                height={280}
                sizes="(max-width: 640px) 150vw, 820px"
                className="portal-artwork absolute left-1/2 top-[30%] h-auto w-[190%] max-w-none -translate-x-1/2 -translate-y-1/2"
                priority
              />

              <span className="absolute inset-x-[12%] bottom-[15%] z-10 flex flex-col items-center text-center">
                <span className="mb-3 text-[0.6rem] font-black uppercase tracking-[0.3em] text-[#9c415c] sm:text-[0.68rem]">
                  Swaipa
                </span>
                <strong className="font-serif text-[clamp(1.7rem,3.5vw,2.6rem)] font-medium leading-[0.92] tracking-[-0.045em] text-[#141714]">
                  Rūbų išpardavimai
                </strong>
              </span>
            </span>
          </span>
        </a>

        <div className="mt-6 text-center sm:mt-8">
          <p className="font-serif text-2xl tracking-[-0.03em] text-white/90 sm:text-3xl">
            Rūbų išpardavimai
          </p>
          <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-[0.24em] text-[#df8299] sm:text-xs">
            rubai.swaipa.lt <span aria-hidden="true">↗</span>
          </p>
        </div>
      </section>

      <footer className="relative z-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-white/10 py-5 text-center text-[0.65rem] uppercase tracking-[0.2em] text-white/30 sm:justify-between sm:text-xs">
        <span>© {new Date().getFullYear()} Swaipa</span>
        <span>Kiti portalai — netrukus</span>
      </footer>
    </main>
  );
}
