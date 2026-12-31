import { Link } from "react-router-dom";
import DeletionRequestForm from "@/components/legal/DeletionRequestForm";
import LegalLayout, { Mail, type LegalSection } from "@/components/legal/LegalLayout";
import { LEGAL } from "@/config/legal";

const sections: LegalSection[] = [
  { id: "what", title: "What can be deleted", body: <ul>
    <li>Your account and profile information.</li>
    <li>Business settings, connected WhatsApp details and access tokens.</li>
    <li>Contacts, phone numbers, messages and media stored by Sparcx.</li>
    <li>Enquiries and support correspondence.</li>
  </ul> },
  { id: "submit", title: "How to request deletion", body: <ol>
    <li>Use the <a href="#request-form">form below</a>, or email <Mail /> with the subject "Data deletion request".</li>
    <li>Verify your identity when we contact you.</li>
    <li>We review the request and tell you what will be deleted or retained.</li>
    <li>We delete the data and confirm by email.</li>
  </ol> },
  { id: "verify", title: "Identity verification", body: <p>We may ask you to reply from your registered email address or confirm a code sent to your WhatsApp number. We may ask for proof that you can act for a business account. Do not send passwords or government ID numbers.</p> },
  { id: "review", title: "Review and timeframe", body: <>
    <p>We aim to acknowledge requests within {LEGAL.ackTime} and complete verified requests within {LEGAL.deletionTime}. If we need longer or cannot delete something, we will explain why.</p>
    <p>If a business used Sparcx to message you, that business controls the data. We will pass on your request or help it respond.</p>
  </> },
  { id: "whatsapp", title: "WhatsApp information", body: <p>We remove the phone number, profile name, messages and media covered by your request from our active systems, and ask relevant service providers to do the same. This does not delete your WhatsApp account, chats on anyone's phone, or information Meta holds independently. Disconnecting or uninstalling an app may not delete stored data, so send a request.</p> },
  { id: "retained", title: "What we may retain", body: <p>We may keep limited records needed for tax and accounting law, security, fraud prevention, legal disputes or lawful orders, and a record of your request. Backup copies expire after {LEGAL.backupTime}. Retained data is used only for those purposes.</p> },
  { id: "support", title: "Support", body: <p>Questions about a request: <Mail /> or {LEGAL.phone}. See also our <Link to="/privacy-policy">Privacy Policy</Link>.</p> },
];

const DataDeletion = () => (
  <LegalLayout title="Data Deletion Instructions" path="/data-deletion" sections={sections}
    intro={<>How to ask Sparcx to delete your personal information. <a className="underline" href="#request-form">Go to the request form</a>.</>}>
    <DeletionRequestForm />
  </LegalLayout>
);

export default DataDeletion;
