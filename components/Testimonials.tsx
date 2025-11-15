'use client';

import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Store Owner',
    company: 'Urban Boutique',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    quote: 'RetailHub transformed our business operations completely. The inventory management system alone saved us countless hours and significantly reduced costs.'
  },
  {
    name: 'Michael Chen',
    role: 'Operations Manager',
    company: 'TechStyle Retail',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    quote: 'The analytics tools provided insights we never knew we needed. Our sales have increased by 40% since implementing their solutions.'
  },
  {
    name: 'Emily Rodriguez',
    role: 'CEO',
    company: 'Fashion Forward',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    quote: 'Outstanding service and support. The customer engagement features have helped us build stronger relationships with our clientele.'
  },
  {
    name: 'David Thompson',
    role: 'Retail Director',
    company: 'Metro Stores',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    quote: 'Professional, reliable, and innovative. RetailHub understands the challenges of modern retail and delivers solutions that actually work.'
  },
  {
    name: 'Jennifer Park',
    role: 'Marketing Manager',
    company: 'Lifestyle Brands',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80',
    quote: 'The best investment we\'ve made for our retail operations. The team is responsive, knowledgeable, and truly cares about our success.'
  },
  {
    name: 'Robert Williams',
    role: 'Founder',
    company: 'Prime Retail Group',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    quote: 'RetailHub\'s solutions scale perfectly with our growing business. Their expertise in retail technology is unmatched in the industry.'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            Client Success Stories
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Discover how businesses like yours have transformed their retail operations with our solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}