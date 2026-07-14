import { Link } from 'react-router-dom';
import {
  Download,
  LogIn,
  UserPlus,
  Shield,
  Smartphone,
  Zap,
  Gamepad2,
  Lock,
  Star,
  CheckCircle2,
  ArrowRight,
  HelpCircle,
  RefreshCw,
  Bell,
  Headphones,
} from 'lucide-react';
import SEO from '../components/SEO';
import CTAButton from '../components/CTAButton';
import Logo from '../components/Logo';
import { PAGE_SEO, REGISTER_URL } from '../lib/constants';

const FAQ_ITEMS = [
  {
    question: 'What is YaarWin Game?',
    answer:
      'YaarWin Game is a mobile gaming application that offers a variety of interactive games and entertainment features. Users can download the YaarWin Game APK, register an account, and access the platform directly from their Android device.',
  },
  {
    question: 'How do I download the YaarWin Game APK?',
    answer:
      'To download the YaarWin Game APK, click the Download APK button on this page, which will redirect you to the official registration page. From there, follow the prompts to get the latest version of the YaarWin app for your device.',
  },
  {
    question: 'Is the YaarWin Game APK safe to install?',
    answer:
      'The YaarWin Game APK available through the official link is scanned for security. Always download from the official source to ensure you receive an authentic, unmodified file. Enable installation from trusted sources in your device settings.',
  },
  {
    question: 'How do I complete the YaarWin Register process?',
    answer:
      'Click the Register Now button, which takes you to the official registration page. Enter your phone number or email, create a password, enter the invitation code if prompted, and verify your account to start playing.',
  },
  {
    question: 'What is the YaarWin Login process?',
    answer:
      'After registering, use the YaarWin Login page by entering your phone number or email and the password you created. Once authenticated, you will have full access to the YaarWin Game dashboard and features.',
  },
  {
    question: 'Can I use YaarWin Game on iOS devices?',
    answer:
      'Currently, the YaarWin Game APK is designed for Android devices. iOS users should check the official website for any future compatibility updates or alternative access methods.',
  },
  {
    question: 'What should I do if I forget my YaarWin password?',
    answer:
      'If you forget your password, use the forgot password link on the YaarWin Login page. Enter your registered phone number or email, follow the verification steps, and create a new password to regain access.',
  },
  {
    question: 'Does YaarWin Game charge any fees to register?',
    answer:
      'Registering a YaarWin Game account is free. Users simply need to provide valid contact details and complete the verification process. Any in-app transactions are clearly presented within the app.',
  },
  {
    question: 'How often is the YaarWin app updated?',
    answer:
      'The YaarWin app receives regular updates to improve performance, add new games, and enhance security. Always install the latest version from the official source to access the newest features.',
  },
  {
    question: 'Is YaarWin Game suitable for all ages?',
    answer:
      'YaarWin Game is intended for users who meet the legal age requirement in their jurisdiction. We encourage all users to review our Terms & Conditions and play responsibly. The platform is for entertainment purposes.',
  },
];

const FEATURES = [
  {
    icon: Zap,
    title: 'Fast & Smooth Gameplay',
    description:
      'YaarWin Game is optimized for speed, delivering smooth performance even on mid-range Android devices with minimal lag.',
  },
  {
    icon: Shield,
    title: 'Secure Platform',
    description:
      'Your YaarWin Login credentials and personal data are protected with industry-standard encryption and secure authentication.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Design',
    description:
      'The YaarWin app is built specifically for mobile, offering an intuitive interface that is easy to navigate on any screen size.',
  },
  {
    icon: Gamepad2,
    title: 'Multiple Game Modes',
    description:
      'Explore a variety of game modes within the YaarWin Game platform, each designed to deliver a unique entertainment experience.',
  },
  {
    icon: RefreshCw,
    title: 'Regular Updates',
    description:
      'The YaarWin app is updated frequently with new features, improved stability, and fresh content to keep the experience engaging.',
  },
  {
    icon: Headphones,
    title: 'User Support',
    description:
      'YaarWin Game provides customer support to assist with login, registration, and app-related inquiries whenever you need help.',
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Download the YaarWin Game APK',
    description:
      'Click the Download APK button to visit the official page and get the latest YaarWin app file for your Android device.',
  },
  {
    number: '02',
    title: 'Install the App',
    description:
      'Open the downloaded APK file, allow installation from trusted sources if prompted, and complete the installation in seconds.',
  },
  {
    number: '03',
    title: 'Register Your Account',
    description:
      'Launch the YaarWin app, tap Register, enter your phone number or email, create a password, and verify your account.',
  },
  {
    number: '04',
    title: 'Login & Start Playing',
    description:
      'Use your credentials on the YaarWin Login screen to access the dashboard and begin exploring all available games.',
  },
];

export default function Home() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'YaarWin Game',
    applicationCategory: 'GameApplication',
    operatingSystem: 'Android',
    description: PAGE_SEO.home.description,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  return (
    <>
      <SEO page={PAGE_SEO.home}>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
      </SEO>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-yaar-black">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-yaar-green/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-yaar-green-dark/10 rounded-full blur-3xl animate-pulse-glow" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yaar-green/10 border border-yaar-green/30 mb-6">
                <span className="w-2 h-2 rounded-full bg-yaar-green animate-pulse" />
                <span className="text-sm text-yaar-green font-medium">
                  Trusted Gaming Platform
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-yaar-white leading-tight">
                YaarWin Game – Complete Guide to APK Download, Login &amp; Registration
              </h1>

              <p className="mt-6 text-lg text-gray-300 leading-relaxed max-w-xl">
                Your ultimate resource for everything related to YaarWin Game. Learn how to
                download the YaarWin Game APK, complete the registration process, login
                securely, and explore all the features the platform has to offer.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <CTAButton href={REGISTER_URL} external size="lg">
                  <UserPlus className="h-5 w-5" />
                  Register Now
                </CTAButton>
                <CTAButton href={REGISTER_URL} external size="lg" variant="secondary">
                  <LogIn className="h-5 w-5" />
                  Login
                </CTAButton>
                <CTAButton href={REGISTER_URL} external size="lg" variant="outline">
                  <Download className="h-5 w-5" />
                  Download APK
                </CTAButton>
              </div>

              <div className="mt-10 flex items-center gap-6 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-yaar-green" />
                  Secure &amp; Encrypted
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-yaar-green" />
                  Free Registration
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-yaar-green" />
                  Android Compatible
                </div>
              </div>
            </div>

            <div className="hidden lg:flex justify-center animate-fade-in">
              <div className="relative">
                <div className="absolute inset-0 bg-yaar-green/20 blur-3xl rounded-full" />
                <div className="relative bg-yaar-gray-800 border border-yaar-green/30 rounded-3xl p-10 shadow-glow-lg">
                  <div className="flex justify-center mb-6">
                    <Logo showText={false} className="scale-[3]" />
                  </div>
                  <div className="text-center">
                    <h2 className="font-display text-2xl font-bold text-yaar-white">
                      Yaar<span className="text-yaar-green">Win</span> Game
                    </h2>
                    <p className="mt-2 text-sm text-gray-400">Play. Win. Enjoy.</p>
                    <div className="mt-6 flex justify-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yaar-green text-yaar-green" />
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-gray-500">Rated by thousands of users</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Body */}
      <section className="relative bg-yaar-black py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Intro */}
          <div className="prose prose-invert max-w-none">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-yaar-white mb-6">
              Welcome to YaarWin Game – Your Complete Gaming Resource
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              YaarWin Game has emerged as one of the most talked-about mobile gaming platforms,
              offering users an engaging and interactive entertainment experience directly from
              their Android devices. Whether you are a casual player looking for a quick session
              or a dedicated gamer seeking a reliable platform, YaarWin Game provides a
              feature-rich environment designed to meet a wide range of preferences. This
              comprehensive guide covers everything you need to know about the YaarWin Game APK,
              the registration process, the login procedure, app features, security measures, and
              answers to the most frequently asked questions.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              The purpose of this page is to serve as a single, authoritative resource for anyone
              searching for information about YaarWin Game. From downloading the YaarWin Game APK
              to understanding the YaarWin Register and YaarWin Login processes, every step is
              explained in clear, simple language. We also discuss the platform's features,
              security infrastructure, and responsible-use guidelines so that you can make
              informed decisions before getting started.
            </p>
          </div>

          {/* APK Download Section */}
          <div className="mt-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-yaar-white mb-6">
              YaarWin Game APK Download – Step-by-Step Guide
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Downloading the YaarWin Game APK is the first step to accessing the platform. The
              APK file allows Android users to install the YaarWin app directly on their devices
              without going through the Google Play Store. This method is common for gaming
              applications that are distributed independently. Below, we walk you through the
              entire YaarWin App Download process so you can get started quickly and safely.
            </p>

            <div className="my-8 p-6 bg-yaar-gray-800 border border-yaar-green/30 rounded-2xl">
              <h3 className="text-xl font-semibold text-yaar-green mb-4">
                How to Download the YaarWin Game APK
              </h3>
              <ol className="space-y-3 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-yaar-green font-bold">1.</span>
                  <span>
                    Click the <strong className="text-yaar-white">Download APK</strong> button on
                    this page to be redirected to the official YaarWin registration page.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yaar-green font-bold">2.</span>
                  <span>
                    On the official page, locate the APK download link for the latest version of
                    the YaarWin app.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yaar-green font-bold">3.</span>
                  <span>
                    Tap the download button and wait for the YaarWin Game APK file to be saved to
                    your device.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yaar-green font-bold">4.</span>
                  <span>
                    Open your device settings, navigate to security, and enable installation from
                    trusted sources if prompted.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yaar-green font-bold">5.</span>
                  <span>
                    Locate the downloaded APK file in your file manager, tap it, and follow the
                    on-screen instructions to install.
                  </span>
                </li>
              </ol>
              <div className="mt-6">
                <CTAButton href={REGISTER_URL} external size="lg">
                  <Download className="h-5 w-5" />
                  Download YaarWin Game APK
                </CTAButton>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-yaar-white mb-3">
              Why Download the YaarWin Game APK Directly?
            </h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              There are several reasons users choose to download the YaarWin Game APK directly
              rather than through a traditional app store. First, the APK distribution method
              ensures that users always have access to the latest version of the YaarWin app as
              soon as it is released. Second, it allows the developers to reach a broader audience
              without being restricted by store policies. Finally, the direct download process is
              straightforward and gives users full control over when and how they update the
              application.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              It is important to always download the YaarWin Game APK from the official source
              linked on this page. Third-party websites may host modified or outdated versions
              that could compromise your device security. By using the official link, you ensure
              that the file you receive is authentic, unmodified, and safe to install.
            </p>
          </div>

          {/* Registration Section */}
          <div className="mt-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-yaar-white mb-6">
              YaarWin Register – How to Create Your Account
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              The YaarWin Register process is designed to be quick, simple, and secure. Creating
              an account gives you access to the full range of features available within the
              YaarWin Game platform. Registration requires only basic contact information and a
              few minutes of your time. Below is a detailed breakdown of each step involved in
              the YaarWin Register process.
            </p>

            <div className="my-8 p-6 bg-yaar-gray-800 border border-yaar-green/30 rounded-2xl">
              <h3 className="text-xl font-semibold text-yaar-green mb-4">
                YaarWin Registration Steps
              </h3>
              <ol className="space-y-3 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-yaar-green font-bold">1.</span>
                  <span>
                    Click the <strong className="text-yaar-white">Register Now</strong> button to
                    visit the official YaarWin registration page.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yaar-green font-bold">2.</span>
                  <span>
                    Enter your active phone number or email address in the registration form.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yaar-green font-bold">3.</span>
                  <span>
                    Create a strong password that you will use for your YaarWin Login going
                    forward.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yaar-green font-bold">4.</span>
                  <span>
                    If you have an invitation code, enter it in the designated field to link your
                    account.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yaar-green font-bold">5.</span>
                  <span>
                    Complete the verification step via SMS or email to activate your YaarWin Game
                    account.
                  </span>
                </li>
              </ol>
              <div className="mt-6">
                <CTAButton href={REGISTER_URL} external size="lg">
                  <UserPlus className="h-5 w-5" />
                  Register for YaarWin Game
                </CTAButton>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-yaar-white mb-3">
              Tips for a Successful YaarWin Registration
            </h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              When completing the YaarWin Register process, use a phone number or email that you
              have regular access to, as this will be required for verification and future
              account recovery. Choose a password that combines letters, numbers, and symbols to
              maximize the security of your YaarWin Game account. Double-check all entered
              information before submitting the form to avoid any issues during verification.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              Once your registration is complete, you will receive a confirmation that your
              YaarWin Game account has been created. You can then proceed to the YaarWin Login
              page to access the platform and start exploring everything it has to offer.
            </p>
          </div>

          {/* Login Section */}
          <div className="mt-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-yaar-white mb-6">
              YaarWin Login – Accessing Your Account Securely
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              After successfully registering, the YaarWin Login process allows you to access your
              account and all the features of the YaarWin Game platform. The login procedure is
              straightforward and designed with user security in mind. Below, we explain how to
              log in, what to do if you forget your credentials, and how to keep your account
              secure.
            </p>

            <div className="my-8 p-6 bg-yaar-gray-800 border border-yaar-green/30 rounded-2xl">
              <h3 className="text-xl font-semibold text-yaar-green mb-4">
                How to Complete the YaarWin Login
              </h3>
              <ol className="space-y-3 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-yaar-green font-bold">1.</span>
                  <span>
                    Open the YaarWin app or click the <strong className="text-yaar-white">Login</strong>{' '}
                    button on this page.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yaar-green font-bold">2.</span>
                  <span>
                    Enter the phone number or email address you used during YaarWin Register.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yaar-green font-bold">3.</span>
                  <span>Input the password you created during the registration process.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yaar-green font-bold">4.</span>
                  <span>
                    Tap the login button to access your YaarWin Game dashboard and start playing.
                  </span>
                </li>
              </ol>
              <div className="mt-6">
                <CTAButton href={REGISTER_URL} external size="lg" variant="secondary">
                  <LogIn className="h-5 w-5" />
                  Login to YaarWin Game
                </CTAButton>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-yaar-white mb-3">
              What to Do If You Forget Your YaarWin Password
            </h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Forgetting a password is a common occurrence, and YaarWin Game provides a simple
              recovery process. On the YaarWin Login page, look for the forgot password link.
              Click it and enter your registered phone number or email. You will receive a
              verification code or link that allows you to reset your password. Once reset, use
              the new password to log in to your YaarWin Game account.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              To avoid login issues in the future, consider storing your credentials in a secure
              password manager. Never share your YaarWin Login details with anyone, and always
              log out from shared devices to protect your account.
            </p>
          </div>

          {/* Features Section */}
          <div className="mt-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-yaar-white mb-6">
              YaarWin Game Features – What Makes It Stand Out
            </h2>
            <p className="text-gray-300 leading-relaxed mb-8">
              YaarWin Game offers a wide range of features that make it a popular choice among
              mobile gaming enthusiasts. From a user-friendly interface to robust security
              measures, the platform is designed to deliver a seamless and enjoyable experience.
              Below are some of the key features that set YaarWin Game apart from other gaming
              applications.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="p-6 bg-yaar-gray-800 border border-yaar-gray-700 rounded-2xl hover:border-yaar-green/50 hover:shadow-glow-sm transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-yaar-green/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-yaar-green" />
                  </div>
                  <h3 className="text-lg font-semibold text-yaar-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Gameplay Section */}
          <div className="mt-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-yaar-white mb-6">
              YaarWin Game Gameplay – What to Expect
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              The gameplay experience on YaarWin Game is built around accessibility, engagement,
              and variety. Once you complete the YaarWin Login process, you are presented with a
              dashboard that organizes all available games and features in a clean, intuitive
              layout. The platform is designed to be approachable for new users while offering
              enough depth to keep experienced players engaged over time.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              Each game within the YaarWin app is optimized for touch controls and mobile
              performance. The interface responds quickly to inputs, and the visual design uses
              smooth transitions and clear indicators to keep players informed at every step.
              Whether you prefer short sessions or extended gameplay, the YaarWin Game platform
              adapts to your schedule and preferences.
            </p>
            <h3 className="text-xl font-semibold text-yaar-white mb-3 mt-6">
              Getting Started with Gameplay
            </h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              To begin playing, complete the YaarWin App Download, finish the YaarWin Register
              process, and log in using your credentials. From the dashboard, browse the
              available games, select one that interests you, and start playing immediately. The
              YaarWin app also provides notifications and updates so you never miss new content
              or features.
            </p>
          </div>

          {/* How to Get Started */}
          <div className="mt-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-yaar-white mb-6">
              How to Get Started with YaarWin Game
            </h2>
            <p className="text-gray-300 leading-relaxed mb-8">
              Getting started with YaarWin Game is a simple four-step process. From download to
              gameplay, each step is designed to be intuitive and fast. Follow the guide below to
              go from zero to playing in minutes.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STEPS.map((step) => (
                <div
                  key={step.number}
                  className="relative p-6 bg-yaar-gray-800 border border-yaar-gray-700 rounded-2xl"
                >
                  <div className="text-3xl font-display font-bold text-yaar-green/30 mb-3">
                    {step.number}
                  </div>
                  <h3 className="text-base font-semibold text-yaar-white mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <CTAButton href={REGISTER_URL} external size="lg">
                <UserPlus className="h-5 w-5" />
                Join Now
              </CTAButton>
              <CTAButton href={REGISTER_URL} external size="lg" variant="outline">
                <Download className="h-5 w-5" />
                Download APK
              </CTAButton>
            </div>
          </div>

          {/* Security Section */}
          <div className="mt-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-yaar-white mb-6">
              YaarWin Game Security – How Your Data Is Protected
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Security is a top priority for YaarWin Game. The platform implements multiple layers
              of protection to ensure that user data, login credentials, and account information
              remain safe at all times. Understanding these security measures can give you
              peace of mind when using the YaarWin app.
            </p>

            <div className="my-6 space-y-4">
              <div className="flex gap-4 p-4 bg-yaar-gray-800 border border-yaar-gray-700 rounded-xl">
                <Lock className="h-6 w-6 text-yaar-green shrink-0" />
                <div>
                  <h3 className="text-base font-semibold text-yaar-white mb-1">
                    Encrypted Authentication
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    The YaarWin Login process uses encrypted authentication to protect your
                    credentials during transmission, reducing the risk of interception.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 p-4 bg-yaar-gray-800 border border-yaar-gray-700 rounded-xl">
                <Shield className="h-6 w-6 text-yaar-green shrink-0" />
                <div>
                  <h3 className="text-base font-semibold text-yaar-white mb-1">
                    Account Verification
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    During YaarWin Register, account verification via phone or email adds an
                    extra layer of security, ensuring that only legitimate users gain access.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 p-4 bg-yaar-gray-800 border border-yaar-gray-700 rounded-xl">
                <Bell className="h-6 w-6 text-yaar-green shrink-0" />
                <div>
                  <h3 className="text-base font-semibold text-yaar-white mb-1">
                    Activity Monitoring
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    The YaarWin Game platform monitors account activity to detect and prevent
                    unauthorized access, keeping your gaming experience safe and uninterrupted.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed mb-4">
              Users are also encouraged to take personal security measures. Use a unique password
              for your YaarWin Game account, avoid sharing login details, and enable any
              additional security features offered within the app. By combining platform-level
              security with good personal habits, you can enjoy YaarWin Game with confidence.
            </p>
          </div>

          {/* Responsible Use */}
          <div className="mt-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-yaar-white mb-6">
              Responsible Use of YaarWin Game
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              YaarWin Game is designed for entertainment purposes, and we encourage all users to
              engage with the platform responsibly. Gaming should be a fun and enjoyable
              activity, not a source of stress or financial strain. We recommend setting clear
              boundaries for your gaming sessions, including time limits and, where applicable,
              spending limits.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              If you ever feel that your gaming habits are becoming problematic, take a break and
              reassess your usage. The YaarWin app is meant to be a recreational tool, and
              maintaining a healthy balance is essential. For more information, please review our{' '}
              <Link to="/disclaimer" className="text-yaar-green hover:underline">
                Disclaimer
              </Link>{' '}
              and{' '}
              <Link to="/terms-and-conditions" className="text-yaar-green hover:underline">
                Terms &amp; Conditions
              </Link>
              .
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              Additionally, YaarWin Game is intended only for users who meet the legal age
              requirement in their respective jurisdiction. By registering and using the
              platform, you confirm that you are of legal age and accept the terms outlined in our
              policies.
            </p>
          </div>

          {/* FAQ Section */}
          <div className="mt-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-yaar-white mb-2">
              YaarWin Game FAQ – Frequently Asked Questions
            </h2>
            <p className="text-gray-400 mb-8">
              Here are answers to the most common questions about YaarWin Game, the APK download,
              registration, and login process.
            </p>
            <div className="space-y-4">
              {FAQ_ITEMS.map((item, index) => (
                <details
                  key={index}
                  className="group p-5 bg-yaar-gray-800 border border-yaar-gray-700 rounded-xl hover:border-yaar-green/40 transition-colors"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <span className="flex items-center gap-3 text-yaar-white font-medium">
                      <HelpCircle className="h-5 w-5 text-yaar-green shrink-0" />
                      {item.question}
                    </span>
                    <span className="text-yaar-green transition-transform group-open:rotate-180">
                      <ArrowRight className="h-5 w-5 rotate-90" />
                    </span>
                  </summary>
                  <p className="mt-4 text-sm text-gray-400 leading-relaxed pl-8">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="mt-16 p-8 sm:p-12 bg-gradient-to-r from-yaar-gray-800 to-yaar-gray-900 border border-yaar-green/30 rounded-3xl text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-yaar-white mb-4">
              Ready to Start Your YaarWin Game Journey?
            </h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Download the YaarWin Game APK, complete your registration, and login to access a
              world of mobile gaming entertainment. Join thousands of users already enjoying the
              platform.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <CTAButton href={REGISTER_URL} external size="lg">
                <UserPlus className="h-5 w-5" />
                Register Now
              </CTAButton>
              <CTAButton href={REGISTER_URL} external size="lg" variant="outline">
                <Download className="h-5 w-5" />
                Download APK
              </CTAButton>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-gray-300 hover:text-yaar-green transition-colors"
              >
                Contact Support
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
