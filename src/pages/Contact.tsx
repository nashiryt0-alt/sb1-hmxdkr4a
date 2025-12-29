import { useState } from 'react';
import { Mail, Instagram, ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('consultation_requests')
        .insert([{
          full_name: formData.name,
          email: formData.email,
          message: formData.message,
          phone: '',
          subscription_type: 'Contact Form',
          services_interested: [],
          business_name: '',
          budget_range: ''
        }]);

      if (error) throw error;
      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />

      <main>
        <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
          <div className="container-lg">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16">
                <span className="inline-block text-sm font-semibold text-primary-400 tracking-widest uppercase mb-4">
                  Contact
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
                  Get in Touch
                </h1>
                <p className="text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto">
                  Not ready to book a call? Send us a message and we'll get back to you.
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-16">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-8">Send a Message</h2>

                  {isSuccess ? (
                    <div className="bg-gray-900/30 border border-primary-500/30 rounded-2xl p-8 text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-primary-600 to-primary-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                      <p className="text-gray-400">
                        We'll get back to you within 24 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label className="block text-white font-medium mb-2">Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-4 bg-gray-900/50 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                          placeholder="Your name"
                        />
                      </div>

                      <div>
                        <label className="block text-white font-medium mb-2">Email *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-4 bg-gray-900/50 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div>
                        <label className="block text-white font-medium mb-2">Message *</label>
                        <textarea
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          rows={5}
                          className="w-full px-4 py-4 bg-gray-900/50 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors resize-none"
                          placeholder="How can we help?"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-white text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </button>
                    </form>
                  )}
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-white mb-8">Or Reach Out Directly</h2>

                  <div className="space-y-6">
                    <a
                      href="mailto:digital@nashworks.info"
                      className="flex items-center gap-4 p-5 bg-gray-900/30 border border-gray-800/50 rounded-xl hover:border-gray-700 transition-colors group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gray-800/50 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
                        <Mail className="w-5 h-5 text-gray-400 group-hover:text-primary-400 transition-colors" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Email</p>
                        <p className="text-white font-medium">digital@nashworks.info</p>
                      </div>
                    </a>

                    <a
                      href="https://instagram.com/nashworks.digital"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-5 bg-gray-900/30 border border-gray-800/50 rounded-xl hover:border-gray-700 transition-colors group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gray-800/50 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
                        <Instagram className="w-5 h-5 text-gray-400 group-hover:text-primary-400 transition-colors" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Instagram</p>
                        <p className="text-white font-medium">@nashworks.digital</p>
                      </div>
                    </a>
                  </div>

                  <div className="mt-12 p-6 bg-gray-900/30 border border-gray-800/50 rounded-xl">
                    <h3 className="text-lg font-bold text-white mb-3">Prefer to talk?</h3>
                    <p className="text-gray-400 mb-5">
                      Book a strategy call and we'll map out exactly what makes sense for you.
                    </p>
                    <Link
                      to="/book"
                      className="group inline-flex items-center text-primary-400 font-semibold hover:text-primary-300 transition-colors"
                    >
                      Book a Strategy Call
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
