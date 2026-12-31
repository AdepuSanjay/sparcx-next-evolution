import { Link } from "react-router-dom";
import LegalLayout, { Mail, type LegalSection } from "@/components/legal/LegalLayout";
import { LEGAL } from "@/config/legal";

const sections: LegalSection[] = [
  { id: "overview", title: "Introduction", body: <>
    <p>This policy explains how {LEGAL.entity} ("Sparcx", "we"), based in {LEGAL.location}, handles personal information on sparcx.in and in the Sparcx software service.</p>
    <p>We only process information that is necessary to provide, secure and support our services.</p>
  </> },
  { id: "service", title: "What Sparcx does", body: <>
    <p>Sparcx provides software, automation and AI solutions. Our service lets businesses connect a WhatsApp Business number through Meta's WhatsApp Cloud API, then receive, manage and send messages with their customers.</p>
    <p>For account, billing, website and support information, Sparcx decides how it is used. For messages and contacts handled for a business customer, Sparcx processes them on that business's instructions, and the business is responsible for telling you about them and obtaining any consent.</p>
  </> },
  { id: "collect", title: "Information we collect", body: <ul>
    <li><strong>Account information:</strong> name, email address, business name, login details and role.</li>
    <li><strong>Business and WhatsApp account details:</strong> WhatsApp Business Account ID, phone number ID, access tokens, message templates and business profile.</li>
    <li><strong>WhatsApp phone numbers and profile details</strong> of people who message, or are messaged by, a business using Sparcx, including the WhatsApp profile name.</li>
    <li><strong>Message content and metadata:</strong> text, media and attachments, timestamps, message IDs and delivery or read status.</li>
    <li><strong>Enquiries:</strong> name, email, phone number and project details you send through our website, email or WhatsApp.</li>
    <li><strong>Technical information:</strong> IP address, browser or device details and error logs.</li>
  </ul> },
  { id: "how", title: "How we collect it", body: <ul>
    <li>Directly from you, when you register, set up your account or contact us.</li>
    <li>Through the WhatsApp Cloud API, which sends incoming messages and status updates to our platform by webhook and carries the messages a business sends.</li>
    <li>From businesses that add or import contacts.</li>
    <li>Automatically, from the servers that deliver our website and platform.</li>
  </ul> },
  { id: "use", title: "How we use it", body: <>
    <ul>
      <li>To create accounts and connect WhatsApp Business numbers.</li>
      <li>To deliver, display and organise messages and run automations a business has set up.</li>
      <li>To answer enquiries and support requests.</li>
      <li>To keep the service secure, fix faults and prevent misuse.</li>
      <li>To bill for the service and meet legal obligations.</li>
    </ul>
    <p>We rely on your consent, performance of our agreement with you, and other grounds permitted by law. We do not sell personal information, and we do not use message content for advertising or to train AI models.</p>
  </> },
  { id: "security", title: "Storage and security", body: <>
    <p>Platform data is stored in a MongoDB database. We use safeguards such as encrypted connections (HTTPS), restricted access to production data and protected storage of credentials.</p>
    <p>No system is completely secure. If a breach affects your personal data, we will notify affected people and authorities as the law requires.</p>
  </> },
  { id: "meta", title: "Meta and WhatsApp", body: <p>Messages sent through WhatsApp are also processed by Meta Platforms and WhatsApp under their own terms. See the <a href="https://www.whatsapp.com/legal/business-data-processing-terms">WhatsApp Business data processing terms</a> and the <a href="https://www.facebook.com/privacy/policy/">Meta Privacy Policy</a>. We use data received from Meta only as needed to provide the service and as Meta's platform terms allow. Sparcx is an independent service and is not endorsed by Meta.</p> },
  { id: "sharing", title: "Sharing and service providers", body: <>
    <p>We share information only as needed with:</p>
    <ul>
      <li>Meta and WhatsApp, to send and receive messages.</li>
      <li>Database, hosting and infrastructure providers, including MongoDB and Vercel.</li>
      <li>Content providers used by this website (Google Fonts, Cloudinary and Unsplash), which receive technical data such as your IP address when your browser loads their files.</li>
      <li>Email and support providers.</li>
      <li>The business you are messaging, and its authorised users.</li>
      <li>Authorities or professional advisers, where the law requires it or to protect legal rights.</li>
    </ul>
  </> },
  { id: "retention", title: "Retention and deletion", body: <>
    <p>We keep information only while it is needed for the service, or as the law requires. Account and message data is kept while the business account is active, unless deletion is requested earlier.</p>
    <p>We aim to complete verified deletion requests within {LEGAL.deletionTime}. Backup copies expire after {LEGAL.backupTime}. See <Link to="/data-deletion">Data Deletion Instructions</Link>.</p>
  </> },
  { id: "rights", title: "Your rights and choices", body: <>
    <p>Subject to applicable law, you can ask to access, correct or erase your information, withdraw consent, nominate someone to act for you, and raise a grievance. Email <Mail />.</p>
    <p>To stop messages from a business, tell that business or block it in WhatsApp. If your request concerns data we hold for a business, we will pass it on or help that business respond.</p>
  </> },
  { id: "children", title: "Children's privacy", body: <p>Sparcx is a business service and accounts are only for people aged 18 or over. We do not knowingly collect children's personal data for our own purposes. If you believe we have, contact us and we will delete it unless the law requires us to keep it.</p> },
  { id: "transfers", title: "International transfers", body: <p>Our providers, including Meta, may process information outside India. Where this happens, we follow applicable transfer restrictions and use appropriate contractual protections.</p> },
  { id: "changes", title: "Changes to this policy", body: <p>We may update this policy. The date above shows the latest version, and we will give account holders notice of significant changes.</p> },
  { id: "contact", title: "Privacy contact", body: <p>{LEGAL.entity}, privacy and grievance requests: <Mail />, {LEGAL.phone}, {LEGAL.location}. We aim to acknowledge requests within {LEGAL.ackTime}. Grievances are answered within 90 days.</p> },
];

const PrivacyPolicy = () => (
  <LegalLayout title="Privacy Policy" path="/privacy-policy" sections={sections}
    intro="What Sparcx collects, why we need it, who it is shared with and how you can control it." />
);

export default PrivacyPolicy;
