import { Link } from "react-router-dom";
import LegalLayout, { Mail, type LegalSection } from "@/components/legal/LegalLayout";
import { LEGAL } from "@/config/legal";

const sections: LegalSection[] = [
  { id: "acceptance", title: "Acceptance", body: <p>These terms are an agreement between you and {LEGAL.entity} ("Sparcx"). By creating an account or using our services, you accept them. If you act for a business, you confirm you can bind it. If you do not agree, do not use the services.</p> },
  { id: "services", title: "The services", body: <p>Sparcx provides software-as-a-service for business messaging and automation, including tools built on the WhatsApp Cloud API. Features and fees depend on your plan or written agreement. A signed agreement takes priority over these terms where they conflict.</p> },
  { id: "accounts", title: "Accounts", body: <p>You must be at least 18, give accurate information, keep credentials secure and tell us promptly about unauthorised access. You are responsible for activity under your account.</p> },
  { id: "business", title: "Business responsibilities", body: <ul>
    <li>Manage your users and their access.</li>
    <li>Obtain each recipient's opt-in before messaging them, and honour opt-outs.</li>
    <li>Publish your own privacy notice and have a lawful basis for the data you process.</li>
    <li>Keep your WhatsApp Business profile accurate and offer a way to reach a person when you automate replies.</li>
    <li>Check automated or AI-generated content before relying on it.</li>
  </ul> },
  { id: "whatsapp", title: "WhatsApp and Meta", body: <>
    <p>You must follow the <a href="https://whatsappbusiness.com/policy/">WhatsApp Business Messaging Policy</a> and Meta's applicable terms. Outside the 24-hour customer service window, only approved message templates may be sent. Meta may charge fees, set limits, reject templates or restrict numbers.</p>
    <p>Sparcx depends on Meta's platform but does not control it and is not endorsed by Meta. Changes or outages there may affect our services.</p>
  </> },
  { id: "use", title: "Acceptable use and prohibited activities", body: <>
    <p>Use the services lawfully and only for legitimate business communication. You must not:</p>
    <ul>
      <li>Send spam, bulk messages without consent, or harassing, hateful, deceptive or illegal content.</li>
      <li>Impersonate others, phish, or collect passwords or payment card details.</li>
      <li>Promote goods or services that WhatsApp or the law prohibits.</li>
      <li>Upload malware, probe or bypass security, scrape, overload or reverse engineer the service except as law permits.</li>
      <li>Resell access without our written permission.</li>
    </ul>
  </> },
  { id: "availability", title: "Delivery and availability", body: <p>We do not guarantee that any message will be delivered, read or delivered on time, or that the services will be uninterrupted or error free. Do not use Sparcx for emergency or safety-critical communication.</p> },
  { id: "termination", title: "Suspension and termination", body: <p>You may stop using the services and ask us to close your account. We may suspend or terminate access for a breach, non-payment, security or legal risk, or a requirement from Meta. Where practical, we will give notice. Fees already due remain payable. Data is then handled under our <Link to="/privacy-policy">Privacy Policy</Link> and <Link to="/data-deletion">deletion process</Link>.</p> },
  { id: "ip", title: "Data and intellectual property", body: <p>You keep ownership of your data and content, and permit us to process it only to provide, secure and support the services. Sparcx and its licensors own the software, design and brand. You receive a limited, non-exclusive, non-transferable right to use the services while these terms apply.</p> },
  { id: "third-party", title: "Third-party services", body: <p>Integrations such as Meta, database and hosting providers have their own terms. We are not responsible for services we do not control.</p> },
  { id: "liability", title: "Limitation of liability", body: <>
    <p>To the extent law permits, the services are provided "as is", and Sparcx is not liable for indirect or consequential loss, lost profits, lost data or third-party platform failures.</p>
    <p>Our total liability for any claim is limited to the fees you paid for the affected service in the three months before the event. Nothing here excludes liability that cannot legally be excluded. You will cover reasonable losses arising from your unlawful content or breach of these terms.</p>
  </> },
  { id: "changes", title: "Changes to the services and terms", body: <p>We may modify services or update these terms. We will give notice of significant changes. Continuing to use the services after they take effect means you accept them.</p> },
  { id: "law", title: "Governing law", body: <p>Indian law applies. Courts in Hyderabad, Telangana have jurisdiction, subject to any mandatory rights you have.</p> },
  { id: "contact", title: "Contact and support", body: <p><Mail />, {LEGAL.phone}, {LEGAL.location}.</p> },
];

const TermsOfService = () => (
  <LegalLayout title="Terms of Service" path="/terms" sections={sections}
    intro="The rules for using Sparcx, what we are responsible for and what you are responsible for." />
);

export default TermsOfService;
