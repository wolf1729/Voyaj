import Link from "next/link";
import LegalPage from "@/components/layout/LegalPage";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = {
  title: "Privacy policy — Voyaj",
  description: "What information Voyaj collects on voyaj.xyz and the waitlist, why, and what you can do about it.",
  alternates: { canonical: "/privacy" },
};

const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      intro="This policy tells you what information Voyaj collects on voyaj.xyz, why we collect it, and what you can do about it. It covers this website and the waitlist. The Voyaj app is not available yet. We will update this policy before the app is available."
    >
      <h2>Who we are</h2>
      <p>
        Voyaj is a trip planning app that is in development. In this policy, “Voyaj”, “we” and “us” mean the
        Voyaj team. For questions about your information, send an email to {mail}.
      </p>

      <h2>What we collect</h2>
      <h3>When you join the waitlist</h3>
      <ul>
        <li>Your email address.</li>
        <li>Your first destination, if you type one. This is optional.</li>
        <li>The date and time when you joined.</li>
      </ul>
      <h3>When you visit the website</h3>
      <p>
        We use Vercel Web Analytics and Vercel Speed Insights. They record anonymous data about visits: the pages
        that you view, the website that sent you, your browser, device type, operating system, country, and how
        fast the pages load. They do not use cookies, and we cannot use this data to identify you.
      </p>
      <h3>When you send us an email</h3>
      <p>Your email address and the text that you send.</p>
      <p>
        We do not collect passwords, payment details or your precise location. This website does not use
        cookies.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To send you an email that confirms that you are on the waitlist.</li>
        <li>To send you an email when Voyaj is available.</li>
        <li>To learn which places people want to visit, so that we can prepare Voyaj for them.</li>
        <li>To understand how people use the website, and to make it faster and easier to use.</li>
        <li>To reply to your emails.</li>
      </ul>
      <p>
        We do not sell your information. We do not use it for advertising, and we do not give it to other
        companies for their marketing.
      </p>
      <p>
        We use your email address and destination because you gave them to us when you joined the waitlist. You
        can take back this permission at any time. See “Your choices” below.
      </p>

      <h2>Who receives your information</h2>
      <p>We use these service providers. They use your information only to give their service to us.</p>
      <ul>
        <li>
          <strong>Vercel</strong> hosts the website and our server, and gives us the website analytics.
        </li>
        <li>
          <strong>MongoDB Atlas</strong> stores the waitlist.
        </li>
        <li>
          <strong>Resend</strong> sends our emails.
        </li>
        <li>
          <strong>Our email service</strong> receives the emails that you send to {mail}.
        </li>
      </ul>
      <p>
        We can also give information to the authorities if the law tells us to. These service providers can
        store information on servers in other countries.
      </p>

      <h2>How long we keep your information</h2>
      <p>
        We keep your waitlist details until you tell us to remove them, or until we close the waitlist. We keep
        emails that you send to us for as long as we need them to reply to you.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>
          <strong>Leave the waitlist.</strong> Use the “Unsubscribe by email” link in our emails, or send an
          email to {mail}.
        </li>
        <li>
          <strong>See, correct or delete your information.</strong> Send an email to {mail}. We will reply in
          30 days or less.
        </li>
        <li>
          <strong>Complain.</strong> If you think that we did not use your information correctly, tell us first.
          You can also complain to the data protection authority in your country.
        </li>
      </ul>

      <h2>Children</h2>
      <p>
        Voyaj is not for children. Do not join the waitlist if you are younger than 18. If we find that we have
        information about a person who is younger than 18, we will delete it.
      </p>

      <h2>How we keep your information safe</h2>
      <p>
        Information goes between your browser and our servers over an encrypted connection (HTTPS), and only the
        Voyaj team can see the waitlist. But no website is completely safe, and we cannot promise that your
        information will never be seen by others.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If we change this policy, we will change the date at the top of this page. If the change is important,
        we will also tell you by email.
      </p>

      <h2>Contact</h2>
      <p>
        Send an email to {mail}. See also our <Link href="/terms">terms of use</Link>.
      </p>
    </LegalPage>
  );
}
