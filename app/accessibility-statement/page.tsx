import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Accessibility Statement' };

export default function AccessibilityStatementPage() {
  return (
    <LegalPage eyebrow="Legal" title="Accessibility Statement" effectiveDate="March 1st, 2025">
      <p>
        At O-Max Staffing, we are committed to ensuring our website is accessible and usable for
        everyone, including individuals with disabilities. We believe in equal access to information
        and are continuously working to improve the user experience for all visitors.
      </p>

      <div>
        <h2>Our Commitment</h2>
        <p className="mt-3">
          We strive to meet the standards set by the Web Content Accessibility Guidelines (WCAG)
          2.1, Level AA, and are taking active steps to maintain and enhance accessibility on our
          website.
        </p>
      </div>

      <div>
        <h2>Accessibility Features</h2>
        <ul className="mt-3">
          <li>Clear, consistent navigation</li>
          <li>Keyboard navigability</li>
          <li>Text alternatives for images and non-text content</li>
          <li>Support for screen readers and other assistive technologies</li>
        </ul>
      </div>

      <div>
        <h2>Ongoing Efforts</h2>
        <p className="mt-3">
          We regularly test and update our website to identify and resolve potential accessibility
          issues. We also welcome feedback from our users to help us improve.
        </p>
      </div>

      <div>
        <h2>Contact Us</h2>
        <p className="mt-3">
          If you experience any difficulty accessing any part of our site or have questions or
          suggestions, please reach out to{' '}
          <a href={`mailto:${site.emailSales}`}>{site.emailSales}</a>.
        </p>
        <p className="mt-3">
          O-Max Staffing, Brooklyn, New York. We’re here to help and will do our best to make the
          information you need accessible.
        </p>
      </div>
    </LegalPage>
  );
}
