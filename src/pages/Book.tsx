import { useState } from 'react';
import { Check, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Book() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    client_type: '',
    message: ''
  });

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 3) {
      return numbers;
    } else if (numbers.length <= 6) {
      return `${numbers.slice(0, 3)} ${numbers.slice(3)}`;
    } else {
      return `${numbers.slice(0, 3)} ${numbers.slice(3, 6)} ${numbers.slice(6, 9)}`;
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    if (formatted.replace(/\s/g, '').length <= 9) {
      setFormData({ ...formData, phone: formatted });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const phoneWithPrefix = formData.phone ? `+61 ${formData.phone}` : '';
      const { error } = await supabase
        .from('consultation_requests')
        .insert([{
          full_name: formData.full_name,
          email: formData.email,
          phone: phoneWithPrefix,
          subscription_type: formData.client_type,
          message: formData.message,
          services_interested: [],
          business_name: '',
          budget_range: ''
        }]);

      if (error) throw error;
      setIsSuccess(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />

      <main className="pt-24 pb-20">
        <div className="container-lg">
          <Link
            to="/"
            className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="max-w-xl mx-auto">
            {isSuccess ? (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-gradient-to-r from-primary-600 to-primary-500 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-4xl font-bold text-white mb-4">Thank You!</h1>
                <p className="text-gray-400 text-lg mb-8">
                  We've received your request. We'll be in touch within 24 hours to schedule your strategy call.
                </p>
                <Link
                  to="/"
                  className="inline-flex items-center text-primary-400 hover:text-primary-300 font-medium"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Return to Home
                </Link>
              </div>
            ) : (
              <>
                <div className="text-center mb-12">
                  <h1 className="text-4xl lg:text-5xl font-black text-white mb-4">
                    Book a Strategy Call
                  </h1>
                  <p className="text-gray-400 text-lg">
                    We'll map out exactly what makes sense for you.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-white font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.full_name}
                      onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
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
                    <label className="block text-white font-medium mb-2">Phone *</label>
                    <div className="flex">
                      <span className="inline-flex items-center px-4 bg-gray-800 border border-r-0 border-gray-800 rounded-l-xl text-gray-300 font-medium">
                        +61
                      </span>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        className="flex-1 px-4 py-4 bg-gray-900/50 border border-gray-800 rounded-r-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                        placeholder="412 345 678"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">I am a... *</label>
                    <select
                      required
                      value={formData.client_type}
                      onChange={(e) => setFormData({ ...formData, client_type: e.target.value })}
                      className="w-full px-4 py-4 bg-gray-900/50 border border-gray-800 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
                    >
                      <option value="">Select one</option>
                      <option value="Brand">Brand / Business</option>
                      <option value="Creator">Content Creator</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">Tell us about your goals</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-4 bg-gray-900/50 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors resize-none"
                      placeholder="What are you looking to achieve?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-primary-600 to-primary-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary-500/20 hover:shadow-2xl hover:shadow-primary-500/30 hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {isSubmitting ? 'Submitting...' : 'Request Strategy Call'}
                  </button>

                  <p className="text-gray-500 text-sm text-center">
                    We'll respond within 24 hours
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
