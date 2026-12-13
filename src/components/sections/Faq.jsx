import Link from "next/link";

const QUESTIONS = [
  {
    question: "When is Voyaj available?",
    answer: "Soon. Android first, then iOS. We will send you an email when it is available.",
  },
  {
    question: "Can I book tickets and hotels in Voyaj?",
    answer: "Yes. Flights, trains, buses and hotels, for the dates in your plan.",
  },
  {
    question: "How does Voyaj find the place in a reel?",
    answer: "Voyaj reads the caption and the location tag. You confirm the place.",
  },
  {
    question: "Can I travel with people that I do not know?",
    answer: "Yes. Join a public trip. The owner of the trip must accept you.",
  },
  {
    question: "What do you do with my email address?",
    answer: (
      <>
        We use it only to tell you about the launch. Read our{" "}
        <Link href="/privacy" className="text-teal underline underline-offset-3">
          privacy policy
        </Link>
        .
      </>
    ),
  },
];

export default function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mx-auto flex max-w-[880px] flex-col gap-7 px-(--gutter) py-24 max-sm:py-16"
    >
      <h2
        id="faq-title"
        className="font-display text-[clamp(34px,3.6vw,52px)] leading-[1.02] font-extrabold tracking-[-1px]"
      >
        Questions and answers
      </h2>
      {/* The shared name makes the <details> exclusive: opening one closes the others. */}
      <div className="flex flex-col border-t-2 border-ink">
        {QUESTIONS.map(({ question, answer }, index) => (
          <details key={question} name="faq" open={index === 0} className="border-b border-line-strong">
            <summary className="min-h-16 cursor-pointer py-4.5 font-display text-[21px] font-bold">
              {question}
            </summary>
            <p className="mb-5.5 text-base leading-[1.6] text-ink-soft">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
