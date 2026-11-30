import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/seo";
import Link from "next/link";
import { Confirm, LegalPage, LegalSection } from "@/components/legal-page";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.legalName} collects, uses and protects personal data on intelliforge.tech, by email, on WhatsApp and on calls.`,
  alternates: { canonical: "/privacy" },
  openGraph: {
    ...baseOpenGraph,
    title: `Privacy Policy | ${siteConfig.legalName}`,
    url: `${siteConfig.url}/privacy`,
  },
};

/** DD/MM/YYYY — bump whenever the wording below changes. */
const LAST_UPDATED = "30/11/2026";

export default function PrivacyPage() {
  const { legalName, email, phone, address, whatsapp } = siteConfig;

  return (
    <LegalPage label="Legal" title="Privacy Policy" lastUpdated={LAST_UPDATED}>
      <LegalSection id="who-we-are" title="1. Who we are">
        <p>
          This website, intelliforge.tech, and the IntelliForge products are
          operated by <strong>{legalName}</strong> (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;), {address}, India. IntelliForge and IntelliForge AI
          are brand names of {legalName}.
        </p>
        <p>
          {legalName} is the data controller (the &ldquo;Data Fiduciary&rdquo;
          under India&rsquo;s Digital Personal Data Protection Act, 2023) for
          the personal data described in this policy. This policy covers{" "}
          <Confirm>
            intelliforge.tech only, or also the IntelliForge product sites on
            *.intelliforge.tech
          </Confirm>
          .
        </p>
      </LegalSection>

      <LegalSection id="what-we-collect" title="2. What we collect">
        <ul>
          <li>
            <strong>Enquiry and AI-audit forms:</strong> your name, email
            address, phone number (optional), the service you are interested
            in, company size, your message, and your AI-audit answers.
          </li>
          <li>
            <strong>Strategy-call bookings:</strong> your name, email address,
            phone number and booking answers, collected through our scheduling
            provider.
          </li>
          <li>
            <strong>Booking confirmation calls:</strong> when you book a call
            and give a phone number, an automated voice agent may call that
            number to confirm the booking.{" "}
            <Confirm>whether these calls are recorded or transcribed</Confirm>
          </li>
          <li>
            <strong>WhatsApp:</strong> your WhatsApp phone number, profile name
            and the messages you exchange with us (see section 5).
          </li>
          <li>
            <strong>Website voice assistant:</strong> if you choose to talk to
            the voice assistant on this site, your voice input and the
            conversation are processed to answer you.
          </li>
          <li>
            <strong>Email:</strong> the content of emails you send us and our
            replies.
          </li>
          <li>
            <strong>Usage data:</strong> pages visited, device and browser
            type, approximate location and referring site, collected with
            cookies and similar technologies by our analytics tools. Microsoft
            Clarity may record how you interact with pages (session replay).
            Your light/dark theme choice is stored in your own browser.
          </li>
        </ul>
        <p>
          We do not knowingly collect sensitive personal data such as
          financial, health or biometric information through this website.
        </p>
      </LegalSection>

      <LegalSection id="how-we-use" title="3. How we use it">
        <ul>
          <li>To reply to your enquiry and send you the AI-audit report.</li>
          <li>To schedule, confirm and hold strategy calls.</li>
          <li>To provide, quote for and support the services you ask for.</li>
          <li>To reply to you on WhatsApp and send messages you asked for.</li>
          <li>To understand how the website is used and improve it.</li>
          <li>To meet legal, tax and accounting obligations.</li>
        </ul>
        <p>
          We use your data on the basis of the consent you give when you submit
          a form, book a call or message us, and for legitimate uses permitted
          by law. <strong>We do not sell your personal data.</strong>
        </p>
      </LegalSection>

      <LegalSection id="sharing" title="4. Who we share it with">
        <p>
          We share personal data only with service providers that process it
          for us:
        </p>
        <ul>
          <li>Vercel (website hosting)</li>
          <li>AgentMail (sending and receiving email)</li>
          <li>Cal.com (call scheduling)</li>
          <li>OmniDimension (booking confirmation calls and the website voice assistant)</li>
          <li>Meta Platforms / WhatsApp (WhatsApp messaging)</li>
          <li>Google Analytics and Microsoft Clarity (website analytics)</li>
        </ul>
        <p>
          Some of these providers store or process data outside India. We may
          also disclose data where the law requires it.
        </p>
      </LegalSection>

      <LegalSection id="whatsapp" title="5. WhatsApp messaging">
        <p>
          Our WhatsApp Business number is{" "}
          <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
            {phone}
          </a>{" "}
          ({legalName}).
        </p>
        <ul>
          <li>
            <strong>What we collect:</strong> your phone number, WhatsApp
            profile name, and the messages and files you send us.
          </li>
          <li>
            <strong>When we message you:</strong> only after you message us
            first or opt in (for example through our website or when booking a
            call). Messages are replies to your enquiry, booking confirmations
            and reminders, and service updates.{" "}
            <Confirm>
              whether you will also send promotional messages, and if so, how
              users opt in to them
            </Confirm>
          </li>
          <li>
            <strong>Opting out:</strong> reply <strong>STOP</strong> at any time
            and we will stop sending you WhatsApp messages. You can also ask us
            to delete your WhatsApp conversation by writing to{" "}
            <a href={`mailto:${email}`}>{email}</a>.
          </li>
          <li>
            WhatsApp itself is run by Meta and is covered by WhatsApp&rsquo;s own
            privacy policy.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="retention" title="6. How long we keep it">
        <p>
          We keep personal data only as long as we need it for the purposes
          above: <Confirm>retention period for enquiries, bookings and WhatsApp chats (for example, 24 months after the last contact)</Confirm>
          . Records we must keep for tax or accounting are kept for the period
          the law requires.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="7. Your rights">
        <p>
          You can ask us to access, correct, update or erase your personal
          data, withdraw your consent, or nominate someone to act for you.
          Withdrawing consent does not affect processing that already happened.
          To make a request or raise a grievance, contact:
        </p>
        <p>
          <Confirm>
            name or role of the person handling privacy requests and
            grievances, and the email they use (for example {email})
          </Confirm>
        </p>
        <p>
          We aim to respond within{" "}
          <Confirm>response time, for example 30 days</Confirm>. If you are not
          satisfied, you may complain to the Data Protection Board of India.
        </p>
      </LegalSection>

      <LegalSection id="security" title="8. Security">
        <p>
          We use reasonable technical and organisational measures to protect
          personal data, including encrypted (HTTPS) connections and access
          controls on the services we use. No method of transmission or
          storage is completely secure.
        </p>
      </LegalSection>

      <LegalSection id="children" title="9. Children">
        <p>
          Our services are meant for businesses and adults. We do not knowingly
          collect personal data from anyone under 18.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="10. Changes to this policy">
        <p>
          We may update this policy. The date at the top shows when it last
          changed. See also our <Link href="/terms">Terms of Service</Link>.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="11. Contact">
        <p>
          <strong>{legalName}</strong>
          <br />
          {address}, India
          <br />
          Email: <a href={`mailto:${email}`}>{email}</a>
          <br />
          Phone / WhatsApp: {phone}
        </p>
      </LegalSection>
    </LegalPage>
  );
}
