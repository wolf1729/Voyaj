import { CalendarIcon, PeopleIcon, ReelIcon } from "@/components/icons";

const STEPS = [
  {
    number: "01",
    title: "Share the reel",
    body: "Share a reel. Voyaj adds the place to your trip.",
    Icon: ReelIcon,
    card: "-rotate-1",
    photo: "bg-tomato",
    stamp: "rotate-5 bg-mustard",
  },
  {
    number: "02",
    title: "Get a plan for each day",
    body: "Voyaj makes a plan for each day of your trip.",
    Icon: CalendarIcon,
    card: "rotate-[0.8deg]",
    photo: "bg-teal",
    stamp: "-rotate-4 bg-sea",
  },
  {
    number: "03",
    title: "Book and travel together",
    body: "Plan with friends. Book tickets and hotels in the app.",
    Icon: PeopleIcon,
    card: "-rotate-[0.6deg]",
    photo: "bg-ink",
    stamp: "rotate-4 bg-blush",
  },
];

export default function Steps() {
  return (
    <section id="how" aria-labelledby="how-title" className="border-t-2 border-ink bg-card">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-11 px-(--gutter) py-22 max-sm:py-16">
        <div className="flex max-w-[720px] flex-col gap-2.5">
          <span className="text-xs font-semibold tracking-[1.6px] text-ink-muted uppercase">How it works</span>
          <h2
            id="how-title"
            className="font-display text-[clamp(34px,3.6vw,52px)] leading-[1.02] font-extrabold tracking-[-1px]"
          >
            Plan a trip in three steps
          </h2>
        </div>
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-7">
          {STEPS.map(({ number, title, body, Icon, card, photo, stamp }) => (
            <li
              key={number}
              className={`relative flex flex-col gap-4 border border-line bg-cream p-3 shadow-[0_8px_20px_rgba(35,32,26,.08)] ${card}`}
            >
              <div className={`flex h-[150px] items-center justify-center bg-stripes text-card ${photo}`}>
                <Icon size={72} strokeWidth={1.3} />
              </div>
              <span
                aria-hidden="true"
                className={`absolute -top-3 right-4 flex h-16 w-14 items-center justify-center border-3 border-dotted border-card font-display text-[22px] font-black outline outline-line ${stamp}`}
              >
                {number}
              </span>
              <div className="flex flex-col gap-2 px-2 pb-2.5">
                <h3 className="font-display text-[26px] font-extrabold">{title}</h3>
                <p className="text-sm leading-normal text-ink-soft">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
