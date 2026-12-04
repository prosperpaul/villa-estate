import LegalPage from "@/components/LegalPage";
import { EMAIL, OFFICES, WHATSAPP } from "@/lib/contact";

export const metadata = {
  title: "Privacy notice, Haven Properties",
  description: "How Haven Properties collects, uses and protects your personal data under the Nigeria Data Protection Act 2023.",
};

const whatsapp = `+${WHATSAPP.slice(0, 3)} ${WHATSAPP.slice(3, 6)} ${WHATSAPP.slice(6, 9)} ${WHATSAPP.slice(9)}`;

// Describes only what this site actually does. Update it whenever a new form,
// tracking tool or service provider is added.
export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy notice"
      updated="3 December 2026"
      intro="Haven Properties Limited (“Haven”, “we”) respects your privacy. This notice explains what personal data we collect through this website, why, who we share it with, and the rights you have under the Nigeria Data Protection Act 2023 (NDPA)."
      sections={[
        {
          heading: "Who we are",
          paragraphs: [
            `Haven Properties Limited is the data controller for personal data collected on this website. Our offices are in ${OFFICES.join(" and ")}. You can reach us by email at ${EMAIL} or on WhatsApp at ${whatsapp}.`,
          ],
        },
        {
          heading: "What we collect",
          bullets: [
            "Account details: your name, email address, password (stored only in scrambled, hashed form) and whether you are a buyer, agent or landlord.",
            "Enquiries: your name, email, phone number and message when you book a viewing, make an offer, request documents or ask to speak with an agent.",
            "Property submissions: if you list a property, the owner's contact details, the property's address, price, features, title documents and photo links you provide.",
            "Technical data: a sign-in cookie that keeps you logged in, and information your browser stores on your own device (saved homes and an unfinished listing draft).",
          ],
          paragraphs: [
            "We do not use advertising or tracking cookies, and we do not sell your personal data.",
          ],
        },
        {
          heading: "Why we use it (and our lawful basis)",
          bullets: [
            "To respond to your enquiry and arrange viewings, offers and documents (steps you ask us to take before a contract).",
            "To run your account and keep it secure (contract and legitimate interest).",
            "To review, verify and publish property listings submitted to us (contract and legitimate interest).",
            "To prevent fraud and protect buyers, tenants and owners (legitimate interest and legal obligation).",
            "To meet our legal, tax and regulatory duties (legal obligation).",
          ],
        },
        {
          heading: "Who we share it with",
          bullets: [
            "The Haven agent handling your enquiry or listing.",
            "Property owners or landlords, only as needed to progress a viewing, offer or tenancy you asked about.",
            "Service providers who host our website and database (for example Vercel and MongoDB Atlas), under agreements that require them to protect your data.",
            "Lawyers, regulators, courts or law enforcement where the law requires it.",
          ],
        },
        {
          heading: "Transfers outside Nigeria",
          paragraphs: [
            "Our website and database providers may store data on servers outside Nigeria. Where this happens, we rely on the safeguards permitted by the NDPA, such as the provider's contractual data-protection commitments.",
          ],
        },
        {
          heading: "How long we keep it",
          paragraphs: [
            "We keep enquiries and listing records for as long as needed to handle them and for up to six years afterwards for legal and tax purposes. Account data is kept until you ask us to close your account. Data on your own device (saved homes, listing drafts) stays until you clear your browser.",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: ["Under the NDPA you can ask us to:"],
          bullets: [
            "Give you a copy of the personal data we hold about you.",
            "Correct data that is wrong or incomplete.",
            "Delete your data, where we no longer need to keep it.",
            "Stop or limit how we use it, or object to a particular use.",
            "Send your data to you or another organisation in a usable format.",
            "Withdraw consent at any time, where we rely on consent.",
          ],
        },
        {
          heading: "How to make a request or complaint",
          paragraphs: [
            `Email us at ${EMAIL}, message us on WhatsApp at ${whatsapp}, or visit one of our offices. We will reply within 30 days. If you are not satisfied with our response, you can complain to the Nigeria Data Protection Commission (NDPC).`,
          ],
        },
        {
          heading: "Security",
          paragraphs: [
            "Passwords are hashed, connections to this site are encrypted (HTTPS), and only authorised Haven staff can access the admin area. No system is perfectly secure, so please use a strong password that you don't use elsewhere.",
          ],
        },
        {
          heading: "Children",
          paragraphs: ["This website is not intended for anyone under 18, and we do not knowingly collect their data."],
        },
        {
          heading: "Changes to this notice",
          paragraphs: ["We may update this notice. The date at the top shows when it last changed."],
        },
      ]}
    />
  );
}
