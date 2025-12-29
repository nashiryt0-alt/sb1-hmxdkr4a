import React, { useState } from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import OneTimePurchaseForm from './OneTimePurchaseForm';
import { getOneTimeProducts, type StripeProduct } from '../stripe-config';

interface OneTimeService extends StripeProduct {
  features: string[];
  highlight?: boolean;
}

const oneTimeProducts = getOneTimeProducts();

const serviceDetails: Record<string, { features: string[], highlight?: boolean }> = {
  'Brand Identity Package': {
    highlight: true,
    features: [
      'Custom logo design (3 concepts)',
      'Brand color palette',
      'Typography system',
      'Brand style guide',
      'Social media templates',
      'All source files included',
      '2 rounds of revisions'
    ]
  },
  'Content Strategy Blueprint': {
    highlight: true,
    features: [
      '30-day content calendar',
      'Platform-specific strategies',
      'Audience analysis report',
      'Competitor analysis',
      'Hashtag research',
      'Posting schedule optimization',
      '1-hour strategy call'
    ]
  },
  'Video Production Package': {
    features: [
      'Full-day filming session',
      'Professional equipment & crew',
      'Up to 3 final videos',
      'Advanced editing & effects',
      'Color grading',
      'Sound design & mixing',
      'Custom thumbnails',
      'All raw footage included'
    ]
  },
  'Social Media Audit': {
    features: [
      'All platforms analyzed',
      'Performance metrics review',
      'Competitor comparison',
      'Content gap analysis',
      'Growth recommendations',
      'Detailed PDF report',
      '30-minute consultation call'
    ]
  },
  'Website Graphics Bundle': {
    features: [
      '10 custom graphics',
      'Hero images for website',
      'Social media cover images',
      'Promotional banners',
      'All platform sizes',
      'Source files included',
      'Unlimited revisions for 7 days'
    ]
  },
  'Video Content Bundle': {
    features: [
      'Edit up to 15 videos',
      'Advanced editing & transitions',
      'Subtitles & captions',
      'Color correction',
      'Sound optimization',
      'Custom thumbnails',
      'Platform optimization',
      '7-day turnaround'
    ]
  }
};

const oneTimeServices: OneTimeService[] = oneTimeProducts.map(product => ({
  ...product,
  features: serviceDetails[product.name]?.features || [],
  highlight: serviceDetails[product.name]?.highlight
}));

export default function OneTimePurchases() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<{
    name: string;
    price: string;
    priceId: string;
  } | undefined>();

  return (
    <>
    <section id="one-time" className="py-24 bg-gradient-to-b from-black via-gray-900/30 to-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-primary-500/10 border border-primary-500/30 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-primary-400 mr-2" />
            <span className="text-sm font-medium text-primary-400">One-Time Services</span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            One-Time Purchases
          </h2>

          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Professional services with no recurring charges. Pay once and own it forever.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {oneTimeServices.map((service, index) => (
            <div
              key={index}
              className={`relative bg-gray-900/50 backdrop-blur-sm border rounded-2xl p-8 transition-all duration-300 flex flex-col ${
                service.highlight
                  ? 'border-primary-500 shadow-2xl shadow-primary-500/20 hover:-translate-y-2'
                  : 'border-gray-800 hover:shadow-xl hover:shadow-primary-500/10 hover:-translate-y-1 hover:border-primary-500/30'
              }`}
            >
              {service.highlight && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary-600 to-primary-500 text-white px-6 py-2 rounded-full text-xs font-semibold shadow-lg shadow-primary-500/40">
                    POPULAR
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{service.description}</p>
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold text-white">{service.currencySymbol}{service.price}</span>
                  <span className="text-gray-500 ml-2 text-sm">one-time</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => {
                  setSelectedProduct({
                    name: service.name,
                    price: `${service.currencySymbol}${service.price}`,
                    priceId: service.priceId
                  });
                  setIsFormOpen(true);
                }}
                className={`w-full py-3 rounded-lg font-semibold text-sm transition-all duration-300 flex items-center justify-center group ${
                  service.highlight
                    ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/50 hover:scale-105'
                    : 'bg-gray-800 text-primary-400 hover:bg-gray-700 border border-gray-700 hover:border-primary-500/50 hover:scale-105'
                }`}
              >
                Purchase Now
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-300 text-lg mb-4">
            Need a custom package or have questions?
          </p>
          <button
            onClick={() => {
              setSelectedProduct(undefined);
              setIsFormOpen(true);
            }}
            className="bg-gray-900/50 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 hover:border-white hover:scale-105 transition-all duration-300 shadow-xl"
          >
            Contact Us
          </button>
        </div>
      </div>

      {isFormOpen && (
        <OneTimePurchaseForm
          onClose={() => {
            setIsFormOpen(false);
            setSelectedProduct(undefined);
          }}
          selectedProduct={selectedProduct}
        />
      )}
    </section>
    </>
  );
}
