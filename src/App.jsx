import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const root = useRef(null);
  const hero = useRef(null);
  const title = useRef(null);
  const statsWrap = useRef(null);
  const orb = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const t = gsap.timeline({ defaults: { ease: "power3.out" } });
      t.fromTo(
        title.current,
        { y: 16, opacity: 0, filter: "blur(8px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.8 }
      ).fromTo(
        statsWrap.current.children,
        { y: 12, opacity: 0, filter: "blur(8px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.55, stagger: 0.12 },
        "-=0.35"
      );

      gsap.set([orb.current, ring.current], { willChange: "transform" });

      const moveX = gsap.quickTo(orb.current, "x", { duration: 0.45, ease: "power3.out" });
      const moveY = gsap.quickTo(orb.current, "y", { duration: 0.45, ease: "power3.out" });
      const rot = gsap.quickTo(orb.current, "rotation", { duration: 0.55, ease: "power3.out" });
      const scl = gsap.quickTo(orb.current, "scale", { duration: 0.55, ease: "power3.out" });

      const ringRot = gsap.quickTo(ring.current, "rotation", { duration: 0.6, ease: "power3.out" });

      ScrollTrigger.create({
        trigger: hero.current,
        start: "top top",
        end: "+=850",
        scrub: 0.7,
        pin: true,
        pinSpacing: true,
        onUpdate: (self) => {
          const p = self.progress;
          const easeP = 0.5 - Math.cos(Math.PI * p) / 2;

          moveX(-60 + 140 * easeP);
          moveY(12 + 70 * easeP);
          rot(-2 + 5 * easeP);
          scl(1 - 0.05 * easeP);
          ringRot(40 * easeP);
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={root} className="min-h-screen bg-zinc-950 text-white">
      <section ref={hero} className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.10),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(255,255,255,0.06),transparent_60%)]" />
        <div className="absolute -left-56 -top-56 h-[740px] w-[740px] rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -right-64 -bottom-64 h-[820px] w-[820px] rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto flex h-full max-w-6xl items-center px-6">
          <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-2 md:gap-6">
            <div className="flex flex-col justify-center">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-white/70 backdrop-blur">
                ITZFIZZ
                <span className="h-1 w-1 rounded-full bg-white/50" />
                WEB
              </div>

              <h1
                ref={title}
                className="mt-6 text-4xl font-semibold leading-tight tracking-[0.30em] md:text-6xl"
              >
                W E L C O M E
                <br />
                I T Z F I Z Z
              </h1>

              <div ref={statsWrap} className="mt-10 flex flex-wrap gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 backdrop-blur">
                  <div className="text-2xl font-semibold">96%</div>
                  <div className="mt-1 text-xs tracking-widest text-white/60">SATISFACTION</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 backdrop-blur">
                  <div className="text-2xl font-semibold">120+</div>
                  <div className="mt-1 text-xs tracking-widest text-white/60">PROJECTS</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 backdrop-blur">
                  <div className="text-2xl font-semibold">3.2x</div>
                  <div className="mt-1 text-xs tracking-widest text-white/60">SPEED</div>
                </div>
              </div>
            </div>

            <div className="relative flex items-center justify-center md:justify-end">
              <div ref={orb} className="relative h-[360px] w-[360px] md:h-[440px] md:w-[440px]">
                <div
                  ref={ring}
                  className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-xl shadow-[0_70px_220px_rgba(0,0,0,0.80)]"
                />
                <div className="absolute inset-[14px] rounded-full bg-gradient-to-br from-white/12 via-transparent to-transparent ring-1 ring-white/10" />
                <div className="absolute inset-[28px] rounded-full bg-zinc-950/55 ring-1 ring-white/10" />

                <div className="absolute inset-0 grid place-items-center">
                  <div className="h-[320px] w-[320px] rounded-full overflow-hidden border border-white/15 bg-white/[0.06] backdrop-blur-xl shadow-[0_70px_200px_rgba(0,0,0,0.85)] md:h-[360px] md:w-[360px]">
                    <img
                      src="/car.jpg"
                      alt="Car"
                      className="h-full w-full object-cover rounded-full"
                    />
                  </div>
                </div>

                <div className="absolute -bottom-6 left-1/2 h-[14px] w-[78%] -translate-x-1/2 rounded-full bg-white/18 blur-2xl" />
                <div className="absolute -bottom-7 left-1/2 h-[2px] w-[86%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="h-44 rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur"
            />
          ))}
        </div>
      </section>
    </main>
  );
}