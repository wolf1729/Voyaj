import Link from "next/link";
import LegalPage from "@/components/layout/LegalPage";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = {
  title: "Terms of use — Voyaj",
  description: "The terms for using voyaj.xyz and the Voyaj waitlist.",
  alternates: { canonical: "/terms" },
};

const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      intro="These terms apply when you use voyaj.xyz and when you join the Voyaj waitlist. When you use the website, you agree to these terms. If you do not agree, do not use the website."
    >
      <h2>What Voyaj is now</h2>
      <p>
        Voyaj is a trip planning app that is in development. At this time, this website lets you read about
        Voyaj and join the waitlist. The app is not available yet.
      </p>

      <h2>The waitlist</h2>
      <ul>
        <li>Joining the waitlist is free.</li>
        <li>It does not give you an account, a booking, or a right to use the app.</li>
        <li>We do not promise a date when Voyaj will be available.</li>
        <li>We can close the waitlist, or remove an email address from it, at any time.</li>
      </ul>

      <h2>Features and examples</h2>
      <p>
        This website shows features that we plan to include, for example booking flights, trains, buses and
        hotels. These features can change before launch, and some of them may not be available in all
        countries.
      </p>
      <p>
        The trips, places, people and bookings that you see on this website are examples. They are not real
        trips or bookings.
      </p>

      <h2>Your information</h2>
      <p>
        Use an email address that is yours. Our <Link href="/privacy">privacy policy</Link> tells you what we do
        with your information.
      </p>

      <h2>What you must not do</h2>
      <ul>
        <li>Add the email address of another person without their permission.</li>
        <li>Use automated tools to send sign-ups to the waitlist.</li>
        <li>Try to break, overload or get unauthorised access to the website or our servers.</li>
        <li>Copy the design or text of this website for another product or service.</li>
      </ul>

      <h2>Our content</h2>
      <p>
        The Voyaj name, logo, design and text on this website belong to Voyaj. You can share links to this
        website. For any other use, ask us for written permission first.
      </p>

      <h2>No guarantee</h2>
      <p>
        We give this website “as is”. We do not promise that it will always be available, or that it will have
        no errors.
      </p>

      <h2>Limit of our responsibility</h2>
      <p>
        As far as the law permits, Voyaj is not responsible for losses that come from your use of this website or
        the waitlist. Nothing in these terms removes the rights that the law gives you and that an agreement
        cannot remove.
      </p>

      <h2>When the app is available</h2>
      <p>The Voyaj app will have its own terms. You will see them before you use the app.</p>

      <h2>Changes to these terms</h2>
      <p>
        We can change these terms. When we do, we will change the date at the top of this page. If you continue
        to use the website after a change, you agree to the new terms.
      </p>

      <h2>Contact</h2>
      <p>Send an email to {mail}.</p>
    </LegalPage>
  );
}
