import { useState } from 'react';
import { Instagram, Mail } from 'lucide-react';
import PrivacyPolicy from './PrivacyPolicy';
import TermsOfService from './TermsOfService';

export default function Footer() {
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  return (
    <footer id="contact" className="bg-black border-t border-gray-800/50">
      <div className="container-lg py-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
          <div>
            <span className="text-xl font-bold text-white block mb-2">
              NashWorks
            </span>
            <p className="text-gray-400 text-sm">
              Social Media Production & Strategy
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 sm:gap-12">
            <a
              href="mailto:digital@nashworks.info"
              className="flex items-center text-gray-400 hover:text-white transition-colors"
            >
              <Mail className="w-5 h-5 mr-3" />
              digital@nashworks.info
            </a>

            <a
              href="https://instagram.com/nashworks.digital"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-gray-400 hover:text-white transition-colors"
            >
              <Instagram className="w-5 h-5 mr-3" />
              @nashworks.digital
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800/50 mt-12 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <p className="text-gray-500 text-sm">
              2024 NashWorks. All rights reserved.
            </p>
            <div className="flex gap-6 text-gray-500 text-sm">
              <button
                onClick={() => setShowPrivacy(true)}
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => setShowTerms(true)}
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>

      {showPrivacy && <PrivacyPolicy onClose={() => setShowPrivacy(false)} />}
      {showTerms && <TermsOfService onClose={() => setShowTerms(false)} />}
    </footer>
  );
}
