import {
  AddPersonIcon,
  GlobeIcon,
  MapIcon,
  ReelIcon,
  SparkIcon,
  WalletIcon,
} from "@/components/icons";

const FEATURES = [
  { title: "Reel to Reality", body: "Share a reel. Voyaj finds the place in it.", Icon: ReelIcon },
  { title: "Correct times for each day", body: "Move a stop. Voyaj changes the route.", Icon: SparkIcon },
  { title: "See each day on a map", body: "See the route and the travel times.", Icon: MapIcon },
  { title: "Plan with friends", body: "Send one link. All of you edit one plan.", Icon: AddPersonIcon },
  { title: "Travel together", body: "Join a public trip, or make your trip public.", Icon: GlobeIcon },
  {
    title: "Your budget and your pace",
    body: "Select your pace and budget. The plan agrees with them.",
    Icon: WalletIcon,
  },
];

export default function Features() {
  return (
    <section aria-labelledby="features-title" className="bg-teal text-cream">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-11 px-(--gutter) py-22 max-sm:py-16">
        <h2
          id="features-title"
          className="max-w-[720px] font-display text-[clamp(34px,3.6vw,52px)] leading-[1.02] font-extrabold tracking-[-1px]"
        >
          All the parts of your trip are in one plan
        </h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-10 gap-y-9">
          {FEATURES.map(({ title, body, Icon }) => (
            <li key={title} className="flex flex-col gap-2.5">
              <span
                aria-hidden="true"
                className="flex size-13 items-center justify-center border-3 border-dotted border-teal bg-mustard text-ink outline outline-mustard"
              >
                <Icon size={24} strokeWidth={1.8} />
              </span>
              <h3 className="font-display text-[23px] font-bold">{title}</h3>
              <p className="text-[15px] leading-[1.55] text-cream-soft">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
