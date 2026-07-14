import { Link } from 'react-router-dom';
import { Target, Eye, Users, Shield, Award, Heart } from 'lucide-react';
import SEO from '../components/SEO';
import PageLayout from '../components/PageLayout';
import CTAButton from '../components/CTAButton';
import { PAGE_SEO, REGISTER_URL } from '../lib/constants';

const VALUES = [
  {
    icon: Shield,
    title: 'Security First',
    description:
      'We prioritize the safety and privacy of every YaarWin Game user by promoting secure login and registration practices.',
  },
  {
    icon: Award,
    title: 'Quality Content',
    description:
      'Our guides and resources are thoroughly researched to provide accurate, up-to-date information about the YaarWin app.',
  },
  {
    icon: Heart,
    title: 'User-Centric Approach',
    description:
      'Every piece of content we create is designed with the user in mind, ensuring clarity and ease of understanding.',
  },
];

export default function About() {
  return (
    <>
      <SEO page={PAGE_SEO.about} />
      <PageLayout
        title="About YaarWin Game"
        subtitle="Learn about our mission, vision, and commitment to delivering reliable gaming information."
      >
        <div className="prose prose-invert max-w-none">
          <h2 className="font-display text-2xl font-bold text-yaar-white mb-4">
            Our Story
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            YaarWin Game was created with a simple goal: to provide a comprehensive, reliable, and
            user-friendly resource for anyone interested in the YaarWin gaming platform. As the
            popularity of mobile gaming continues to grow, we recognized the need for a trusted
            source of information that covers every aspect of the YaarWin experience, from the
            initial APK download to account registration, login, and ongoing gameplay.
          </p>
          <p className="text-gray-300 leading-relaxed mb-4">
            Our team is made up of gaming enthusiasts and technology writers who understand the
            questions and concerns that new users have. We have spent countless hours exploring
            the YaarWin Game platform, testing its features, and documenting every step of the
            user journey. The result is a resource that is both thorough and accessible, designed
            to help users of all experience levels get the most out of the YaarWin app.
          </p>

          <div className="my-8 grid sm:grid-cols-2 gap-6">
            <div className="p-6 bg-yaar-gray-800 border border-yaar-green/30 rounded-2xl">
              <Target className="h-8 w-8 text-yaar-green mb-3" />
              <h3 className="text-lg font-semibold text-yaar-white mb-2">Our Mission</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                To be the most comprehensive and trustworthy source of information for YaarWin
                Game users worldwide, covering APK downloads, registration, login, and every
                feature the platform offers.
              </p>
            </div>
            <div className="p-6 bg-yaar-gray-800 border border-yaar-green/30 rounded-2xl">
              <Eye className="h-8 w-8 text-yaar-green mb-3" />
              <h3 className="text-lg font-semibold text-yaar-white mb-2">Our Vision</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                To empower mobile gamers with the knowledge they need to use YaarWin Game safely,
                responsibly, and confidently, while fostering a community of informed and engaged
                users.
              </p>
            </div>
          </div>

          <h2 className="font-display text-2xl font-bold text-yaar-white mb-4">
            What We Offer
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            This website serves as an informational hub for YaarWin Game. We provide detailed,
            step-by-step guides for downloading the YaarWin Game APK, completing the YaarWin
            Register process, and navigating the YaarWin Login procedure. Our content is
            structured to be easy to follow, with clear instructions and helpful tips at every
            stage.
          </p>
          <p className="text-gray-300 leading-relaxed mb-4">
            In addition to our guides, we offer in-depth coverage of the platform's features,
            security measures, and gameplay experience. Our FAQ section addresses the most common
            questions users have, and our responsible-use guidelines encourage a healthy and
            balanced approach to gaming.
          </p>

          <h2 className="font-display text-2xl font-bold text-yaar-white mb-4 mt-8">
            Our Core Values
          </h2>
          <div className="grid sm:grid-cols-3 gap-6 my-6">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="p-6 bg-yaar-gray-800 border border-yaar-gray-700 rounded-2xl hover:border-yaar-green/40 transition-colors"
              >
                <value.icon className="h-8 w-8 text-yaar-green mb-3" />
                <h3 className="text-base font-semibold text-yaar-white mb-2">{value.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>

          <h2 className="font-display text-2xl font-bold text-yaar-white mb-4 mt-8">
            Who We Serve
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            <Users className="inline h-5 w-5 text-yaar-green mr-1" />
            Our audience includes new users who are just discovering YaarWin Game for the first
            time, as well as experienced players looking for specific information about updates,
            features, or troubleshooting. Whether you need help with the YaarWin App Download, the
            registration process, or understanding the platform's security features, our content
            is designed to meet your needs.
          </p>
          <p className="text-gray-300 leading-relaxed mb-4">
            We also serve users who are researching YaarWin Game before deciding whether to join.
            Our informational content provides a balanced overview of the platform, its features,
            and the steps required to get started, allowing potential users to make informed
            decisions.
          </p>

          <h2 className="font-display text-2xl font-bold text-yaar-white mb-4 mt-8">
            Important Notice
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            This website is an informational resource and is not officially affiliated with the
            YaarWin Game developers or brand. All trademarks, logos, and brand names mentioned on
            this site are the property of their respective owners. We provide guides and
            information for educational purposes only. For more details, please read our{' '}
            <Link to="/disclaimer" className="text-yaar-green hover:underline">
              Disclaimer
            </Link>{' '}
            and{' '}
            <Link to="/terms-and-conditions" className="text-yaar-green hover:underline">
              Terms &amp; Conditions
            </Link>
            .
          </p>

          <div className="mt-10 p-8 bg-gradient-to-r from-yaar-gray-800 to-yaar-gray-900 border border-yaar-green/30 rounded-3xl text-center">
            <h2 className="font-display text-xl font-bold text-yaar-white mb-4">
              Join the YaarWin Game Community
            </h2>
            <p className="text-gray-300 mb-6">
              Ready to get started? Register your account and download the YaarWin app today.
            </p>
            <CTAButton href={REGISTER_URL} external size="lg">
              Register Now
            </CTAButton>
          </div>
        </div>
      </PageLayout>
    </>
  );
}
