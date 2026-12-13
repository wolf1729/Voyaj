import { PinIcon, PlayIcon } from "@/components/icons";

// Decorative picture of the app next to the hero copy: a phone with a day
// plan, a saved reel, a country stamp and a train ticket.
// Below 500px the stage is scaled as one piece (see .hero-collage in globals.css).

const DAYS = [1, 2, 3, 4, 5];

const DAY_ONE_STOPS = [
  { time: "8:30", place: "Fushimi Inari Taisha" },
  { time: "11:00", place: "Tōfuku-ji" },
  { time: "12:30", place: "Nishiki Market" },
  { time: "15:00", place: "Gion & Yasaka Shrine" },
];

const shadow = "shadow-[0_12px_28px_rgba(35,32,26,.2)]";

export default function HeroCollage() {
  return (
    <div aria-hidden="true" className="hero-collage flex min-w-0 flex-[1_1_440px] justify-center">
      <div className="hero-collage-stage relative h-[620px] w-full max-w-[540px] shrink-0">
        <span className="absolute top-10 left-1/2 -ml-[230px] size-[460px] rounded-full border-2 border-dashed border-line" />

        {/* Phone */}
        <div className="absolute top-[18px] left-1/2 -ml-[135px] h-[560px] w-[270px] rotate-2 overflow-hidden rounded-[38px] border-[10px] border-ink bg-cream shadow-[0_24px_50px_rgba(35,32,26,.25)]">
          <div className="flex h-[150px] flex-col justify-end gap-1 bg-teal bg-stripes px-4 py-3.5 text-cream">
            <span className="font-display text-[26px] leading-[0.95] font-black uppercase">
              Kyoto &amp; Osaka
            </span>
            <span className="text-[11px] tracking-[1px]">12–16 MAR · WITH KABIR &amp; SANA</span>
          </div>
          <div className="flex flex-col gap-2.5 px-3.5 py-3">
            <div className="flex gap-1.5">
              {DAYS.map((day) =>
                day === 1 ? (
                  <span
                    key={day}
                    className="flex h-9 w-[34px] items-center justify-center border-2 border-dotted border-card bg-tomato font-display text-sm font-black text-white"
                  >
                    {day}
                  </span>
                ) : (
                  <span
                    key={day}
                    className="flex h-9 w-[34px] items-center justify-center border border-line bg-card font-display text-sm font-extrabold"
                  >
                    {day}
                  </span>
                ),
              )}
            </div>
            <span className="font-display text-lg font-extrabold">Day 1 · Thursday</span>
            <div className="flex flex-col gap-1.5">
              {DAY_ONE_STOPS.map((stop) => (
                <span
                  key={stop.time}
                  className="flex items-center gap-2.5 border border-line bg-card px-2.5 py-2 text-[13px]"
                >
                  <span className="w-[38px] font-semibold text-tomato-deep">{stop.time}</span>
                  {stop.place}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Country stamp */}
        <span className="absolute top-0 left-1/2 ml-[92px] flex h-[74px] w-[62px] rotate-8 flex-col items-center justify-center gap-0.5 border-3 border-dotted border-card bg-mustard outline outline-line">
          <span className="font-display text-[22px] leading-none font-black">JP</span>
          <span className="text-[10px] font-semibold">5 days</span>
        </span>

        {/* Saved reel */}
        <div className={`absolute top-24 left-0 flex w-[200px] -rotate-6 gap-2.5 border border-line bg-card p-2.5 ${shadow}`}>
          <span className="flex h-[92px] w-[54px] shrink-0 items-center justify-center bg-ink bg-stripes text-cream">
            <PlayIcon size={18} />
          </span>
          <span className="flex min-w-0 flex-col gap-1">
            <span className="text-[11px] text-ink-muted">Reel · @wander.jp</span>
            <span className="font-display text-sm leading-[1.3] italic">“10,000 gates, go at sunrise”</span>
            <span className="mt-auto flex items-center gap-1 text-[11px] font-semibold text-tomato-deep">
              <PinIcon size={13} strokeWidth={2.2} />
              Added to Day 1
            </span>
          </span>
        </div>

        {/* Train ticket */}
        <div className={`absolute right-0 bottom-14 flex w-[260px] rotate-4 border-[1.5px] border-ink bg-card ${shadow}`}>
          <span className="flex grow flex-col gap-0.5 px-3.5 py-3">
            <span className="text-[10px] font-semibold tracking-[1.4px] text-ink-muted">TRAIN · DAY 1</span>
            <span className="font-display text-[19px] font-extrabold">Osaka → Kyoto</span>
            <span className="text-xs text-ink-soft">Thu 12 Mar · 3 seats</span>
          </span>
          <span className="flex w-[72px] shrink-0 items-center justify-center border-l-2 border-dashed border-line-strong">
            <span className="flex h-[30px] items-center rounded-[15px] bg-tomato px-3 text-xs font-semibold text-white">
              Book
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
