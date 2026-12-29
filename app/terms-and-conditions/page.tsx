import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Terms & Conditions' };

export default function TermsPage() {
  return (
    <LegalPage eyebrow="Legal" title="Terms and Conditions" effectiveDate="March 1st, 2025">
      <p>
        By accessing and using the O-Max Staffing website (
        <a href="https://www.omaxstaffing.com">www.omaxstaffing.com</a>), you agree to be bound by
        the following terms and conditions. Please read them carefully. If you do not agree with
        these terms, please do not use our website.
      </p>

      <div>
        <h2>Use of Website</h2>
        <p className="mt-3">
          You may use this website only for lawful purposes and in accordance with these terms. You
          agree not to use the site:
        </p>
        <ul className="mt-3">
          <li>In any way that violates applicable laws or regulations.</li>
          <li>To transmit spam or unsolicited communications.</li>
          <li>To attempt to gain unauthorized access to any part of the website.</li>
        </ul>
      </div>

      <div>
        <h2>Intellectual Property</h2>
        <p className="mt-3">
          All content on this website, including text, graphics, logos, and images, is the property
          of O-Max Staffing or its licensors and is protected by copyright and other intellectual
          property laws. You may not use, reproduce, or distribute any content without our prior
          written permission.
        </p>
      </div>

      <div>
        <h2>Job Applications and Candidate Submissions</h2>
        <p className="mt-3">
          If you submit personal information or a job application through our website, you agree
          that:
        </p>
        <ul className="mt-3">
          <li>The information provided is accurate and up to date.</li>
          <li>We may share your information with potential employers as part of our staffing services.</li>
          <li>Your data will be handled in accordance with our Privacy Policy.</li>
        </ul>
      </div>

      <div>
        <h2>Third-Party Links</h2>
        <p className="mt-3">
          Our website may contain links to third-party websites. These links are provided for
          convenience only. We are not responsible for the content or practices of any third-party
          sites.
        </p>
      </div>

      <div>
        <h2>Disclaimer of Warranties</h2>
        <p className="mt-3">
          We make no guarantees regarding the accuracy, completeness, or availability of the
          website or its content. The website is provided &quot;as is&quot; and &quot;as
          available&quot; without warranties of any kind.
        </p>
      </div>

      <div>
        <h2>Limitation of Liability</h2>
        <p className="mt-3">
          To the fullest extent permitted by law, O-Max Staffing shall not be liable for any damages
          arising from your use of or inability to use the website.
        </p>
      </div>

      <div>
        <h2>Modifications to Terms</h2>
        <p className="mt-3">
          We may revise these terms at any time. Continued use of the website after changes are
          posted constitutes your acceptance of the new terms.
        </p>
      </div>

      <div>
        <h2>Contact Information</h2>
        <p className="mt-3">
          If you have any questions about these Terms and Conditions, please contact us at{' '}
          <a href={`mailto:${site.emailSales}`}>{site.emailSales}</a>.
        </p>
        <p className="mt-3">O-Max Staffing, Brooklyn, New York</p>
      </div>
    </LegalPage>
  );
}
