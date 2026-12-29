import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Privacy Policy' };

export default function PrivacyPolicyPage() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" effectiveDate="September 8th, 2026">
      <p>
        O-Max Staffing (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your
        privacy. This Privacy Policy explains how we collect, use, and share your personal
        information when you visit our website, use our services, or interact with us through
        LinkedIn and other platforms.
      </p>
      <p>
        By using our website (<a href="https://www.omaxstaffing.com">www.omaxstaffing.com</a>) and
        services, you agree to the terms outlined in this Privacy Policy.
      </p>

      <div>
        <h2>Information We Collect</h2>
        <p className="mt-3">We may collect the following types of information:</p>
        <ul className="mt-3">
          <li>
            <strong>Personal Information:</strong> Name, email address, phone number, mailing
            address, job title, employer, and other details you provide when applying for a job or
            using our services.
          </li>
          <li>
            <strong>Automatically Collected Information:</strong> IP address, browser type, device
            information, and cookies when you visit our website.
          </li>
        </ul>
      </div>

      <div>
        <h2>How We Use Your Information</h2>
        <p className="mt-3">We use the collected information to:</p>
        <ul className="mt-3">
          <li>Provide staffing and recruitment services.</li>
          <li>Respond to job applications and inquiries.</li>
          <li>Improve our website and marketing efforts.</li>
          <li>Personalize job recommendations and services.</li>
          <li>Comply with legal and regulatory requirements.</li>
        </ul>
      </div>

      <div>
        <h2>Applicant Data &amp; Recruitment Privacy</h2>
        <p className="mt-3">
          When you apply for a position or interact with O-Max Staffing through our website, web
          forms, WhatsApp, or other recruitment channels, we may collect information such as your
          name, email address, phone number, resume/CV details, and other information you
          voluntarily provide. This information is used exclusively for candidate screening, job
          placement, recruitment, and related employment opportunities. O-Max Staffing implements
          appropriate security measures to help keep applicant information secure and confidential
          and to protect it from unauthorized access, disclosure, alteration, or misuse.
        </p>
      </div>

      <div>
        <h2>Data Sharing &amp; Third-Party Services</h2>
        <p className="mt-3">We do not sell your personal information. However, we may share your data with:</p>
        <ul className="mt-3">
          <li>Clients who are hiring, based on job applications you submit.</li>
          <li>Service providers who help us manage our business (e.g., cloud hosting, analytics).</li>
          <li>LinkedIn, if you interact with our ads or use LinkedIn-integrated features on our site.</li>
        </ul>
      </div>

      <div>
        <h2>Cookies &amp; Tracking Technologies</h2>
        <p className="mt-3">
          We use cookies and similar technologies to track website usage and improve our services.
          If you interact with our LinkedIn ads or visit our website, LinkedIn may use cookies to
          personalize ads and track performance.
        </p>
      </div>

      <div>
        <h2>Your Rights &amp; Choices</h2>
        <p className="mt-3">Depending on your location, you may have the right to:</p>
        <ul className="mt-3">
          <li>Access, update, or delete your personal information.</li>
          <li>Opt out of marketing communications.</li>
          <li>Restrict how we process your data.</li>
        </ul>
      </div>

      <div>
        <h2>Security Measures</h2>
        <p className="mt-3">
          We implement appropriate security measures to protect your personal data. However, no
          system is 100% secure, and we encourage you to take precautions when sharing information
          online.
        </p>
      </div>

      <div>
        <h2>Updates to This Policy</h2>
        <p className="mt-3">
          We may update this Privacy Policy from time to time. Any changes will be posted on this
          page with an updated effective date.
        </p>
      </div>

      <div>
        <h2>Contact Information</h2>
        <p className="mt-3">
          If you have any questions about this Privacy Policy or your data rights, contact us at{' '}
          <a href={`mailto:${site.emailSales}`}>{site.emailSales}</a>.
        </p>
        <p className="mt-3">O-Max Staffing, Brooklyn, New York</p>
      </div>
    </LegalPage>
  );
}
