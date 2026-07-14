import { Link } from 'react-router-dom';
import { Shield, Lock, Eye, Database, Cookie, UserCheck } from 'lucide-react';
import SEO from '../components/SEO';
import PageLayout from '../components/PageLayout';
import { PAGE_SEO } from '../lib/constants';

const SECTIONS = [
  {
    icon: Database,
    title: 'Information We Collect',
    content: [
      'When you use our contact form, we may collect your name, email address, and any information you voluntarily provide in your message. We do not require registration to access the informational content on this website.',
      'We may also collect non-personal data automatically, such as your IP address, browser type, device information, and pages visited. This data is used in aggregate form to analyze website traffic and improve user experience.',
    ],
  },
  {
    icon: Eye,
    title: 'How We Use Your Information',
    content: [
      'The information we collect is used to respond to your inquiries, improve our website content, and analyze user behavior to enhance the overall experience. We do not sell, trade, or rent your personal information to third parties.',
      'Non-personal data may be used for analytics purposes, helping us understand which content is most useful to our visitors and how we can better serve our audience.',
    ],
  },
  {
    icon: Lock,
    title: 'Data Protection and Security',
    content: [
      'We implement appropriate technical and organizational measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. While we strive to use commercially acceptable means to protect your data, no method of transmission over the internet is 100% secure.',
      'Access to personal information is restricted to authorized personnel only, and we maintain strict internal policies to ensure data confidentiality.',
    ],
  },
  {
    icon: Cookie,
    title: 'Cookies and Tracking Technologies',
    content: [
      'This website may use cookies and similar tracking technologies to enhance user experience and analyze website traffic. Cookies are small data files stored on your device that help us understand how visitors interact with our content.',
      'You can choose to disable cookies through your browser settings. However, disabling cookies may affect the functionality of certain features on this website.',
    ],
  },
  {
    icon: UserCheck,
    title: 'Third-Party Services',
    content: [
      'This website may contain links to external websites, including the official YaarWin registration page. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party websites you visit.',
      'Analytics services used on this website may collect data in accordance with their respective privacy policies. We do not control these third-party data collection practices.',
    ],
  },
  {
    icon: Shield,
    title: 'Your Rights',
    content: [
      'You have the right to request access to, correction of, or deletion of your personal information that we have collected. To exercise any of these rights, please contact us through our contact form.',
      'You may also opt out of certain data collection practices by adjusting your browser settings or using available opt-out mechanisms.',
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <SEO page={PAGE_SEO.privacy} />
      <PageLayout
        title="Privacy Policy"
        subtitle="Your privacy is important to us. This policy explains how we collect, use, and protect your information."
      >
        <div className="space-y-8">
          <div>
            <p className="text-gray-300 leading-relaxed">
              This Privacy Policy describes how YaarWin Game (referred to as "we", "us", or "our")
              collects, uses, and protects information when you visit this website. By using this
              website, you consent to the practices described in this policy. We are committed to
              safeguarding your privacy and ensuring that your personal information is handled
              responsibly.
            </p>
          </div>

          {SECTIONS.map((section) => (
            <div key={section.title}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yaar-green/10 flex items-center justify-center">
                  <section.icon className="h-5 w-5 text-yaar-green" />
                </div>
                <h2 className="font-display text-xl font-bold text-yaar-white">{section.title}</h2>
              </div>
              {section.content.map((para, i) => (
                <p key={i} className="text-gray-300 leading-relaxed mb-3 pl-13">
                  {para}
                </p>
              ))}
            </div>
          ))}

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">
              Children's Privacy
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              This website is not directed at children under the legal age requirement in their
              jurisdiction. We do not knowingly collect personal information from individuals who
              do not meet the age requirements. If you believe that a minor has provided us with
              personal information, please contact us so we can take appropriate action.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">
              Changes to This Privacy Policy
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              We reserve the right to update or modify this Privacy Policy at any time. Any
              changes will be posted on this page with an updated revision date. We encourage you
              to review this page periodically to stay informed about how we protect your
              information.
            </p>
            <p className="text-sm text-gray-500">Last updated: July 2025</p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">Contact Us</h2>
            <p className="text-gray-300 leading-relaxed">
              If you have any questions or concerns about this Privacy Policy, please{' '}
              <Link to="/contact" className="text-yaar-green hover:underline">
                contact us
              </Link>{' '}
              through our contact form. We are committed to addressing your privacy-related
              inquiries promptly.
            </p>
          </div>
        </div>
      </PageLayout>
    </>
  );
}
