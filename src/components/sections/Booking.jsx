import { BedIcon, CheckIcon, PlaneIcon, TrainIcon } from "@/components/icons";

const INCLUDED = [
  "Fares for each day of your plan",
  "All tickets stay with the trip",
  "Your group sees what is booked",
];

const BOOKINGS = [
  {
    kind: "FLIGHT · BEFORE DAY 1",
    title: "Bengaluru → Osaka",
    detail: "Wed 11 Mar · 3 travellers",
    Icon: PlaneIcon,
    tile: "bg-ink text-cream",
    action: { style: "solid", label: "See fares" },
  },
  {
    kind: "TRAIN · DAY 1",
    title: "Osaka → Kyoto",
    detail: "Thu 12 Mar · morning",
    Icon: TrainIcon,
    tile: "bg-teal text-cream",
    action: { style: "outline", label: "See times" },
  },
  {
    kind: "HOTEL · DAYS 1–3",
    title: "Near Gion, Kyoto",
    detail: "3 nights · near the Day 1 stops",
    Icon: BedIcon,
    tile: "bg-mustard text-ink",
    action: { style: "outline", label: "See hotels" },
  },
  {
    kind: "HOTEL · DAY 4",
    title: "Namba, Osaka",
    detail: "1 night · booked by Sana",
    Icon: BedIcon,
    tile: "bg-mustard text-ink",
    action: { style: "booked", label: "BOOKED" },
  },
];

function BookingAction({ style, label }) {
  if (style === "booked") {
    return (
      <span className="flex h-8 -rotate-6 items-center gap-1 border-2 border-teal px-2.5 text-[11px] font-semibold tracking-[1.2px] text-teal">
        <CheckIcon size={12} strokeWidth={3} />
        {label}
      </span>
    );
  }
  const look = style === "solid" ? "bg-tomato text-white" : "border-[1.5px] border-ink";
  return (
    <span className={`flex h-8 items-center rounded-2xl px-3 text-xs font-semibold ${look}`}>{label}</span>
  );
}

export default function Booking() {
  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-18 gap-y-14 px-(--gutter) py-24 max-sm:py-16"
    >
      <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4.5">
        <span className="flex h-[30px] items-center self-start bg-mustard px-2.5 text-xs font-semibold tracking-[1.6px] uppercase">
          In the first version
        </span>
        <h2
          id="booking-title"
          className="font-display text-[clamp(34px,3.6vw,52px)] leading-[1.02] font-extrabold tracking-[-1px]"
        >
          Plan and book in one app.
        </h2>
        <p className="text-lg leading-[1.55] text-ink-soft">
          Flights, trains, buses and hotels for the dates in your plan.
        </p>
        <ul className="mt-1 flex flex-col gap-3">
          {INCLUDED.map((item) => (
            <li key={item} className="flex gap-3 text-base leading-[1.45]">
              <span
                aria-hidden="true"
                className="flex size-6 shrink-0 items-center justify-center rounded-full bg-teal text-cream"
              >
                <CheckIcon size={13} strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Decorative example of the bookings screen. */}
      <div
        aria-hidden="true"
        className="flex min-w-0 flex-[1_1_460px] -rotate-1 flex-col gap-3 border-2 border-ink bg-card p-5.5 shadow-[0_18px_40px_rgba(35,32,26,.16)] max-sm:p-3.5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 pb-1.5">
          <span className="font-display text-[22px] font-extrabold">Tickets and hotels · Kyoto &amp; Osaka</span>
          <span className="text-xs text-ink-muted">From your plan</span>
        </div>
        {BOOKINGS.map(({ kind, title, detail, Icon, tile, action }) => (
          <div key={kind} className="flex items-stretch border border-line bg-cream">
            <span className={`flex w-13 shrink-0 items-center justify-center ${tile}`}>
              <Icon size={22} strokeWidth={1.7} />
            </span>
            <span className="flex min-w-0 grow flex-col gap-0.5 px-3.5 py-3">
              <span className="text-[10px] font-semibold tracking-[1.4px] text-ink-muted">{kind}</span>
              <span className="font-display text-lg font-bold">{title}</span>
              <span className="text-xs text-ink-soft">{detail}</span>
            </span>
            <span className="flex w-27 shrink-0 items-center justify-center border-l-2 border-dashed border-line-strong max-sm:w-23">
              <BookingAction {...action} />
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
