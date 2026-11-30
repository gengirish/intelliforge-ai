import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/seo";
import Link from "next/link";
import { Confirm, LegalPage, LegalSection } from "@/components/legal-page";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms for using intelliforge.tech and engaging ${siteConfig.legalName}.`,
  alternates: { canonical: "/terms" },
  openGraph: {
    ...baseOpenGraph,
    title: `Terms of Service | ${siteConfig.legalName}`,
    url: `${siteConfig.url}/terms`,
  },
};

/** DD/MM/YYYY — bump whenever the wording below changes. */
const LAST_UPDATED = "30/11/2026";

export default function TermsPage() {
  const { legalName, email, phone, address } = siteConfig;

  return (
    <LegalPage label="Legal" title="Terms of Service" lastUpdated={LAST_UPDATED}>
      <LegalSection id="operator" title="1. Who we are">
        <p>
          intelliforge.tech is operated by <strong>{legalName}</strong>{" "}
          (&ldquo;we&rdquo;, &ldquo;us&rdquo;), {address}, India. IntelliForge
          and IntelliForge AI are brand names of {legalName}. By using this
          website you agree to these terms.
        </p>
      </LegalSection>

      <LegalSection id="website" title="2. Using this website">
        <ul>
          <li>
            Content on this website is general information about our services.
            It is not legal, financial or other professional advice.
          </li>
          <li>
            Prices shown on the website are starting prices. The final scope,
            price and timeline of any project are set out in a written
            proposal or agreement.
          </li>
          <li>
            Do not misuse the website: no attempts to break its security,
            scrape it at a harmful rate, or submit false or abusive
            information through its forms.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="engagements" title="3. Client engagements">
        <p>
          Paid work is governed by the written proposal or agreement we sign
          with you. If that agreement conflicts with these terms, the agreement
          wins.
        </p>
        <p>
          Ownership of what we build for you is set out in that agreement. Our
          standard position is that the code, prompts and workflows we build
          for you are yours in full.{" "}
          <Confirm>whether ownership passes on delivery or on full payment</Confirm>
        </p>
        <p>
          LLM API, cloud and third-party tooling costs are separate and are
          paid by you directly on your own accounts, unless your agreement
          says otherwise.
        </p>
      </LegalSection>

      <LegalSection id="events" title="4. Events and paid sessions">
        <p>
          Paid events such as masterclasses are subject to the details on the
          event page. Refunds and cancellations:{" "}
          <Confirm>
            refund and cancellation policy for paid events (for example, full
            refund if cancelled 48 hours before the session, none after)
          </Confirm>
          .
        </p>
      </LegalSection>

      <LegalSection id="communications" title="5. Email, calls and WhatsApp">
        <p>
          When you contact us or book a call, you agree that we may reply by
          email, phone or WhatsApp about your enquiry or booking, including an
          automated call to confirm a booking. On WhatsApp, reply{" "}
          <strong>STOP</strong> at any time to stop receiving messages from us.
          Your mobile operator&rsquo;s normal charges may apply. How we handle
          your data is described in our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </LegalSection>

      <LegalSection id="ip" title="6. Our content">
        <p>
          The website&rsquo;s text, design, logos and the IntelliForge name and
          marks belong to {legalName}. You may not copy or reuse them
          commercially without our written permission. Links to third-party
          sites and products are provided for convenience; we are not
          responsible for their content.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="7. Liability">
        <p>
          The website is provided &ldquo;as is&rdquo;. To the extent the law
          allows, we are not liable for indirect or consequential loss arising
          from your use of the website.{" "}
          <Confirm>
            any cap on liability you want to state here (for engagements this
            is usually set in the client agreement)
          </Confirm>
        </p>
      </LegalSection>

      <LegalSection id="law" title="8. Governing law">
        <p>
          These terms are governed by the laws of India. Disputes are subject
          to the courts at{" "}
          <Confirm>jurisdiction, for example Hyderabad, Telangana</Confirm>.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="9. Changes">
        <p>
          We may update these terms. The date at the top shows when they last
          changed.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="10. Contact">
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
