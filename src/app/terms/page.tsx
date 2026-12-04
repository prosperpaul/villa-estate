import LegalPage from "@/components/LegalPage";
import { EMAIL, WHATSAPP } from "@/lib/contact";

export const metadata = {
  title: "Terms of use, Haven Properties",
  description: "The terms that apply when you use the Haven Properties website.",
};

const whatsapp = `+${WHATSAPP.slice(0, 3)} ${WHATSAPP.slice(3, 6)} ${WHATSAPP.slice(6, 9)} ${WHATSAPP.slice(9)}`;

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      updated="3 December 2026"
      intro="These terms apply when you use the Haven Properties website. By using the site you agree to them. If you do not agree, please do not use the site."
      sections={[
        {
          heading: "About us",
          paragraphs: [
            "This website is run by Haven Properties Limited (“Haven”, “we”), a property agency operating in Nigeria. How we handle your personal data is explained in our privacy notice.",
          ],
        },
        {
          heading: "Listings and information",
          paragraphs: [
            "We work to keep listings accurate, but prices, availability, sizes, features and photos are provided for guidance and can change without notice. A listing is an invitation to enquire, not an offer that can be accepted online.",
            "Where a listing shows title documents as verified, this reflects checks we carried out at the time. Always complete your own legal due diligence, through your own lawyer, before paying any money or signing any agreement.",
          ],
        },
        {
          heading: "Protect yourself from fraud",
          bullets: [
            "Never pay inspection fees upfront, or send money to a personal account, before a property has been physically verified.",
            "Haven staff will never ask you to pay into a personal bank account.",
            "If something looks suspicious, contact us on WhatsApp before you pay.",
          ],
        },
        {
          heading: "Calculators and estimates",
          paragraphs: [
            "The mortgage, affordability and rent tools give rough estimates only. They are not financial, legal or tax advice and are not an offer of credit. Speak to a licensed lender or adviser before making decisions.",
          ],
        },
        {
          heading: "Your account",
          paragraphs: [
            "You are responsible for keeping your password safe and for activity on your account. Tell us straight away if you think someone else has used it. We may suspend accounts that are misused.",
          ],
        },
        {
          heading: "Listing a property with us",
          bullets: [
            "You confirm that you own the property or are authorised to let or sell it, and that the information and documents you provide are true.",
            "Submissions are reviewed before publication. We may edit, decline or remove any listing.",
            "Any agency fees and terms are agreed separately in writing before we market your property.",
          ],
        },
        {
          heading: "Acceptable use",
          paragraphs: ["Do not use the site to post false or misleading information, impersonate anyone, collect other people's data, or interfere with the site's security or operation."],
        },
        {
          heading: "Our content",
          paragraphs: ["The text, photos, design and logo on this site belong to Haven or our licensors. You may view and share pages for personal use, but not copy or reuse them commercially without our written permission."],
        },
        {
          heading: "Liability",
          paragraphs: [
            "We provide the site “as is” and cannot guarantee it will always be available or error-free. To the extent the law allows, we are not liable for losses arising from reliance on listing information or from using the site. Nothing in these terms limits liability that cannot be limited by Nigerian law.",
          ],
        },
        {
          heading: "Governing law",
          paragraphs: ["These terms are governed by the laws of the Federal Republic of Nigeria. Disputes will be handled by the courts of Lagos State, unless the law gives you the right to use another court."],
        },
        {
          heading: "Changes and contact",
          paragraphs: [
            `We may update these terms. The date at the top shows when they last changed. Questions? Email us at ${EMAIL} or message us on WhatsApp at ${whatsapp}.`,
          ],
        },
      ]}
    />
  );
}
