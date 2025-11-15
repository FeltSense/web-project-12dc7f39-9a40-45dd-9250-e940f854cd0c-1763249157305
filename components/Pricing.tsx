'use client';

import { Check, Zap } from 'lucide-react';

const features = [
  'Complete Store Management Suite',
  'Real-Time Inventory Tracking',
  'Advanced Sales Analytics Dashboard',
  'Customer Engagement Tools',
  'Multi-Location Support',
  'Priority Customer Support',
  'Mobile App Access',
  'Automated Reporting',
  'Custom Integrations',
  'Training & Onboarding'
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Everything you need to transform your retail business, all in one comprehensive package.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-blue-600">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2">Professional Plan</h3>
                  <p className="text-blue-100">Complete retail management solution</p>
                </div>
                <div className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-full font-bold flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Popular
                </div>
              </div>
            </div>

            <div className="p-8 sm:p-12">
              <div className="flex items-baseline justify-center mb-8">
                <span className="text-6xl font-bold text-gray-900">$29</span>
                <span className="text-2xl text-gray-600 ml-2">/month</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="bg-blue-100 rounded-full p-1 mt-0.5">
                      <Check className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <a
                  href="https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-blue-600 text-white text-center px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl hover:scale-105"
                >
                  Start Your Free Trial
                </a>
                <p className="text-center text-gray-600 text-sm">
                  No credit card required • Cancel anytime • 30-day money-back guarantee
                </p>
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-8 mt-12 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600">Active Retailers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">99.9%</div>
              <div className="text-gray-600">Uptime SLA</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
              <div className="text-gray-600">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}