import { useState } from 'react';
import { Mail, MessageSquare, Send, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import PageLayout from '../components/PageLayout';
import CTAButton from '../components/CTAButton';
import { PAGE_SEO, REGISTER_URL } from '../lib/constants';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      <SEO page={PAGE_SEO.contact} />
      <PageLayout
        title="Contact Us"
        subtitle="Have a question about YaarWin Game? Send us a message and we'll get back to you as soon as possible."
      >
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {submitted && (
              <div className="mb-6 p-4 bg-yaar-green/10 border border-yaar-green/40 rounded-xl flex items-center gap-3 animate-fade-in">
                <CheckCircle2 className="h-5 w-5 text-yaar-green" />
                <p className="text-sm text-yaar-green">
                  Thank you! Your message has been sent. We'll respond shortly.
                </p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-yaar-gray-800 border border-yaar-gray-700 rounded-xl text-yaar-white placeholder-gray-500 focus:outline-none focus:border-yaar-green focus:shadow-glow-sm transition-all"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-yaar-gray-800 border border-yaar-gray-700 rounded-xl text-yaar-white placeholder-gray-500 focus:outline-none focus:border-yaar-green focus:shadow-glow-sm transition-all"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-yaar-gray-800 border border-yaar-gray-700 rounded-xl text-yaar-white placeholder-gray-500 focus:outline-none focus:border-yaar-green focus:shadow-glow-sm transition-all"
                  placeholder="What is your inquiry about?"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-yaar-gray-800 border border-yaar-gray-700 rounded-xl text-yaar-white placeholder-gray-500 focus:outline-none focus:border-yaar-green focus:shadow-glow-sm transition-all resize-none"
                  placeholder="Write your message here..."
                />
              </div>
              <CTAButton type="submit" size="lg">
                <Send className="h-5 w-5" />
                Send Message
              </CTAButton>
            </form>
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-yaar-gray-800 border border-yaar-gray-700 rounded-2xl">
              <Mail className="h-8 w-8 text-yaar-green mb-3" />
              <h3 className="text-base font-semibold text-yaar-white mb-1">Email Us</h3>
              <p className="text-sm text-gray-400">
                For general inquiries about YaarWin Game, reach out via our contact form.
              </p>
            </div>
            <div className="p-6 bg-yaar-gray-800 border border-yaar-gray-700 rounded-2xl">
              <MessageSquare className="h-8 w-8 text-yaar-green mb-3" />
              <h3 className="text-base font-semibold text-yaar-white mb-1">Support</h3>
              <p className="text-sm text-gray-400">
                Need help with YaarWin Login, registration, or the APK download? Use the form and
                mention your issue.
              </p>
            </div>
            <div className="p-6 bg-yaar-gray-800 border border-yaar-gray-700 rounded-2xl">
              <Clock className="h-8 w-8 text-yaar-green mb-3" />
              <h3 className="text-base font-semibold text-yaar-white mb-1">Response Time</h3>
              <p className="text-sm text-gray-400">
                We typically respond to inquiries within 24 to 48 hours.
              </p>
            </div>
            <div className="p-6 bg-yaar-gray-800 border border-yaar-gray-700 rounded-2xl">
              <MapPin className="h-8 w-8 text-yaar-green mb-3" />
              <h3 className="text-base font-semibold text-yaar-white mb-1">Online Resource</h3>
              <p className="text-sm text-gray-400">
                YaarWin Game is an online informational platform. We do not have a physical office
                location.
              </p>
            </div>
            <div className="p-6 bg-gradient-to-r from-yaar-gray-800 to-yaar-gray-900 border border-yaar-green/30 rounded-2xl">
              <h3 className="text-base font-semibold text-yaar-white mb-2">
                Ready to Get Started?
              </h3>
              <p className="text-sm text-gray-400 mb-4">
                Register your YaarWin Game account today.
              </p>
              <CTAButton href={REGISTER_URL} external size="sm">
                Register Now
              </CTAButton>
            </div>
          </div>
        </div>
      </PageLayout>
    </>
  );
}
