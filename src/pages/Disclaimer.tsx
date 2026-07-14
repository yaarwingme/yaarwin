import { Link } from 'react-router-dom';
import { AlertTriangle, Info, ShieldCheck } from 'lucide-react';
import SEO from '../components/SEO';
import PageLayout from '../components/PageLayout';
import CTAButton from '../components/CTAButton';
import { PAGE_SEO, REGISTER_URL } from '../lib/constants';

export default function Disclaimer() {
  return (
    <>
      <SEO page={PAGE_SEO.disclaimer} />
      <PageLayout
        title="Disclaimer"
        subtitle="Please read this disclaimer carefully before using the information provided on this website."
      >
        <div className="space-y-8">
          <div className="p-6 bg-yaar-gray-800 border border-yaar-green/30 rounded-2xl flex gap-4">
            <AlertTriangle className="h-8 w-8 text-yaar-green shrink-0" />
            <div>
              <h2 className="text-lg font-semibold text-yaar-white mb-2">
                Informational Purpose Only
              </h2>
              <p className="text-sm text-gray-400 leading-relaxed">
                This website is an informational resource dedicated to providing guides and
                content about YaarWin Game. We do not operate, own, or control the YaarWin Game
                platform, application, or any associated services. All information presented here
                is for general informational and educational purposes only.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">
              No Affiliation
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              This website is not affiliated with, endorsed by, sponsored by, or officially
              connected to the YaarWin Game brand, its developers, or any of its partners. All
              trademarks, logos, brand names, and service marks mentioned on this site are the
              property of their respective owners. References to YaarWin Game and related terms
              are used solely for the purpose of identification and providing informational
              content.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">
              Accuracy of Information
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              We make every effort to ensure that the information provided on this website is
              accurate and up to date at the time of publication. However, we make no
              representations or warranties of any kind, express or implied, about the
              completeness, accuracy, reliability, suitability, or availability of the
              information, guides, or related content. Any reliance you place on such
              information is strictly at your own risk.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              Features, processes, and details related to YaarWin Game may change over time. We
              recommend verifying critical information directly through the official YaarWin
              platform before making any decisions.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">
              No Professional Advice
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              <Info className="inline h-5 w-5 text-yaar-green mr-1" />
              The content on this website does not constitute professional, legal, financial, or
              technical advice. Any guides related to YaarWin Game APK downloads, registration,
              login, or gameplay are provided for informational purposes only. Users should
              exercise their own judgment and seek professional advice where appropriate.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">
              Responsible Use
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              <ShieldCheck className="inline h-5 w-5 text-yaar-green mr-1" />
              We encourage all users to engage with YaarWin Game responsibly. Gaming should be
              treated as a form of entertainment, not as a source of income or a financial
              strategy. Users must ensure they meet the legal age requirements in their
              jurisdiction before registering or using the platform. If you feel that your gaming
              habits are becoming problematic, we strongly encourage you to seek help and take a
              break from gaming activities.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">
              External Links
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              This website may contain links to external websites, including the official YaarWin
              registration page. We have no control over the nature, content, and availability of
              those sites. The inclusion of any links does not necessarily imply a recommendation
              or endorsement of the views expressed within them. We are not responsible for the
              content or practices of any external websites.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">
              Limitation of Liability
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              In no event will we be liable for any loss or damage including, without limitation,
              indirect or consequential loss or damage, or any loss or damage whatsoever arising
              from the use of this website or reliance on any information provided. Through this
              website, you are able to link to other websites which are not under our control. We
              have no control over the nature, content, and availability of those sites.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">
              Google Ads Compliance
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              This website is designed to comply with Google Ads policies by providing
              informational, non-promotional content. We do not promote gambling, betting, or any
              activity that violates Google's advertising policies. All content is intended to be
              educational and informational in nature. For more details about our policies, please
              review our{' '}
              <Link to="/privacy-policy" className="text-yaar-green hover:underline">
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link to="/terms-and-conditions" className="text-yaar-green hover:underline">
                Terms &amp; Conditions
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-yaar-white mb-3">
              Changes to This Disclaimer
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              We reserve the right to update or modify this disclaimer at any time without prior
              notice. Any changes will be posted on this page with an updated revision date. Your
              continued use of this website after any changes constitutes acceptance of the
              revised disclaimer.
            </p>
            <p className="text-sm text-gray-500">Last updated: July 2025</p>
          </div>

          <div className="p-8 bg-gradient-to-r from-yaar-gray-800 to-yaar-gray-900 border border-yaar-green/30 rounded-3xl text-center">
            <p className="text-gray-300 mb-6">
              Have questions about this disclaimer? Reach out to us.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <CTAButton href={REGISTER_URL} external size="md">
                Register Now
              </CTAButton>
              <CTAButton to="/contact" size="md" variant="outline">
                Contact Us
              </CTAButton>
            </div>
          </div>
        </div>
      </PageLayout>
    </>
  );
}
