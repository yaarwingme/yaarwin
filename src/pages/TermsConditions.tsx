import { Link } from 'react-router-dom';
import { FileText, CheckSquare, AlertCircle, Scale, Globe, RefreshCw } from 'lucide-react';
import SEO from '../components/SEO';
import PageLayout from '../components/PageLayout';
import { PAGE_SEO } from '../lib/constants';

const SECTIONS = [
  {
    icon: CheckSquare,
    title: 'Acceptance of Terms',
    content: [
      'By accessing and using this website, you accept and agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use this website. Your continued use of the site constitutes acceptance of any updates or modifications to these terms.',
    ],
  },
  {
    icon: FileText,
    title: 'Use of Content',
    content: [
      'All content provided on this website is for informational and educational purposes only. You may not reproduce, distribute, or republish any content from this website without prior written permission. Unauthorized use of the content may violate copyright, trademark, and other applicable laws.',
      'You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of, restrict, or inhibit anyone else\'s use of the site. Prohibited behavior includes harassing, defamatory, or otherwise objectionable activity.',
    ],
  },
  {
    icon: AlertCircle,
    title: 'No Warranty',
    content: [
      'This website and its content are provided "as is" without any warranties of any kind, express or implied. We do not warrant that the information on this site is accurate, complete, or current. Your use of the website is at your own risk, and we are not liable for any damages arising from its use.',
    ],
  },
  {
    icon: Scale,
    title: 'Limitation of Liability',
    content: [
      'In no event shall YaarWin Game, its team, or its contributors be liable for any direct, indirect, incidental, consequential, or punitive damages arising out of your use of or inability to use this website. This includes, but is not limited to, errors, omissions, interruptions, or delays in the website\'s operation.',
    ],
  },
  {
    icon: Globe,
    title: 'Third-Party Links',
    content: [
      'This website contains links to external websites, including the official YaarWin registration page. We are not responsible for the content, accuracy, or practices of these third-party sites. The inclusion of links does not imply endorsement, and you access these sites at your own risk.',
    ],
  },
  {
    icon: RefreshCw,
    title: 'Changes to Terms',
    content: [
      'We reserve the right to modify these Terms and Conditions at any time. Updates will be posted on this page with a revised date. It is your responsibility to review these terms periodically. Your continued use of the website after any changes signifies your acceptance of the updated terms.',
    ],
  },
];

export default function TermsConditions() {
  return (
    <>
      <SEO page={PAGE_SEO.terms} />
      <PageLayout
        title="Terms & Conditions"
        subtitle="Please read these terms carefully before using this website. By using this site, you agree to these terms."
      >
        <div className="space-y-8">
          <div>
            <p className="text-gray-300 leading-relaxed">
              These Terms and Conditions govern your use of the YaarWin Game informational website.
              By accessing this website, you agree to comply with and be bound by the following
              terms. If you do not agree with any part of these terms, please discontinue use of
              this website immediately.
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
                <p key={i} className="text-gray-300 leading-relaxed mb-3">
                  {para}
                </p>
              ))}
            </div>
          ))}

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">
              Intellectual Property
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              All content on this website, including text, graphics, logos, and design elements,
              is the property of YaarWin Game or its content creators and is protected by
              intellectual property laws. Trademarks and brand names mentioned on this site
              belong to their respective owners. You may not use any content without express
              written permission.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">
              User Conduct
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              You agree to use this website in a manner that is lawful and respectful. You shall
              not attempt to disrupt the website, upload malicious content, or engage in any
              activity that could damage, disable, or impair the site. Any violation of these
              terms may result in restricted access to the website.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">
              Responsible Gaming
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              YaarWin Game is an informational platform. We do not facilitate or promote gambling,
              betting, or any activity that violates applicable laws. Users must ensure they meet
              the legal age requirements in their jurisdiction before engaging with any gaming
              platform. We encourage responsible gaming habits and provide resources for users
              who may need support. For more information, see our{' '}
              <Link to="/disclaimer" className="text-yaar-green hover:underline">
                Disclaimer
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">
              Governing Law
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              These Terms and Conditions shall be governed by and construed in accordance with
              applicable laws. Any disputes arising from the use of this website shall be
              resolved in accordance with the relevant jurisdiction's legal framework.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">Contact Us</h2>
            <p className="text-gray-300 leading-relaxed">
              If you have any questions about these Terms and Conditions, please{' '}
              <Link to="/contact" className="text-yaar-green hover:underline">
                contact us
              </Link>
              . We are happy to clarify any aspects of these terms.
            </p>
            <p className="text-sm text-gray-500 mt-4">Last updated: July 2025</p>
          </div>
        </div>
      </PageLayout>
    </>
  );
}
