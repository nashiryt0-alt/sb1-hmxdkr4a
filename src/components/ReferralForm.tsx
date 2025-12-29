import React, { useState } from 'react';
import { X, Check, Gift } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface ReferralFormProps {
  onClose: () => void;
}

export default function ReferralForm({ onClose }: ReferralFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    referrer_name: '',
    referrer_email: '',
    referrer_phone: '',
    client_name: '',
    client_email: '',
    client_phone: '',
    client_business: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('referral_requests')
        .insert([formData]);

      if (error) throw error;

      setIsSuccess(true);
      setTimeout(() => {
        onClose();
      }, 3000);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to submit referral. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div
        className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className="relative bg-gradient-to-br from-primary-600 via-primary-500 to-primary-600 border-4 border-yellow-400 rounded-3xl p-14 max-w-lg w-full text-center shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Animated background */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-300 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>

          {/* Content */}
          <div className="relative z-10">
            <div className="relative w-28 h-28 mx-auto mb-6">
              <div className="absolute inset-0 bg-yellow-400 rounded-full animate-ping"></div>
              <div className="relative w-28 h-28 bg-gradient-to-br from-yellow-400 to-yellow-300 rounded-full flex items-center justify-center shadow-2xl">
                <Check className="w-16 h-16 text-black" strokeWidth={4} />
              </div>
            </div>
            <h3 className="text-5xl font-black text-white mb-4 drop-shadow-lg">Success!</h3>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-6 border-2 border-white/40">
              <p className="text-white text-xl font-bold mb-2">
                Your referral has been submitted!
              </p>
              <p className="text-white/90 text-lg">
                Once your client signs up, you'll receive <span className="text-yellow-300 font-black text-2xl">1 FREE WEEK</span> of any service!
              </p>
            </div>
            <p className="text-white text-sm font-medium">
              🎉 We'll notify you when they convert
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black border-2 border-primary-500/50 rounded-3xl p-8 md:p-10 max-w-3xl w-full my-8 max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-600/10 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="absolute inset-0 bg-primary-500 rounded-full animate-ping opacity-30"></div>
                <div className="relative w-14 h-14 bg-gradient-to-br from-primary-600 to-primary-500 rounded-full flex items-center justify-center shadow-xl">
                  <Gift className="w-8 h-8 text-white" />
                </div>
              </div>
              <div>
                <span className="inline-block bg-yellow-400 text-black text-xs font-extrabold px-3 py-1 rounded-full mb-2 animate-pulse">LIMITED OFFER</span>
                <h2 className="text-3xl md:text-4xl font-black text-white">Refer & Earn Rewards</h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-lg"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <div className="bg-gradient-to-r from-primary-600 to-primary-500 rounded-2xl p-8 mb-8 shadow-xl border-2 border-primary-400/50">
            <div className="text-center">
              <p className="text-white text-xl md:text-2xl font-bold mb-3">
                Get <span className="text-yellow-300 font-black text-3xl md:text-4xl">1 FREE WEEK</span> of any service!
              </p>
              <p className="text-white/90 text-base md:text-lg font-medium">
                🎁 No limits on referrals = Unlimited free weeks for you!
              </p>
            </div>
          </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Your Information</h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-medium mb-2">Your Name *</label>
                <input
                  type="text"
                  required
                  value={formData.referrer_name}
                  onChange={(e) => setFormData({ ...formData, referrer_name: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Your Email *</label>
                <input
                  type="email"
                  required
                  value={formData.referrer_email}
                  onChange={(e) => setFormData({ ...formData, referrer_email: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Your Phone (Optional)</label>
              <input
                type="tel"
                value={formData.referrer_phone}
                onChange={(e) => setFormData({ ...formData, referrer_phone: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          <div className="border-t border-gray-700 pt-6 space-y-4">
            <h3 className="text-xl font-bold text-white">Client Information</h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-medium mb-2">Client Name *</label>
                <input
                  type="text"
                  required
                  value={formData.client_name}
                  onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="Jane Smith"
                />
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Client Email *</label>
                <input
                  type="email"
                  required
                  value={formData.client_email}
                  onChange={(e) => setFormData({ ...formData, client_email: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="jane@company.com"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-medium mb-2">Client Phone (Optional)</label>
                <input
                  type="tel"
                  value={formData.client_phone}
                  onChange={(e) => setFormData({ ...formData, client_phone: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Client Business (Optional)</label>
                <input
                  type="text"
                  value={formData.client_business}
                  onChange={(e) => setFormData({ ...formData, client_business: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="Company Name"
                />
              </div>
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Additional Details (Optional)</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors resize-none"
                placeholder="Tell us about the client and why they'd be a great fit..."
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-yellow-400 to-yellow-300 text-black px-8 py-5 rounded-2xl font-black text-xl shadow-2xl hover:from-yellow-300 hover:to-yellow-200 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 border-4 border-yellow-200"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </span>
            ) : (
              <span className="flex items-center justify-center">
                🎁 Submit Referral & Earn Free Week
                <svg className="w-6 h-6 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            )}
          </button>

          <p className="text-gray-300 text-sm text-center font-medium mt-4">
            💬 We'll contact the client and notify you once they convert
          </p>
        </form>
        </div>
      </div>
    </div>
  );
}
