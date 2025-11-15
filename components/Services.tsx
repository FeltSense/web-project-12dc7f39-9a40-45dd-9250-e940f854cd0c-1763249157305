'use client';

import { Store, Package, TrendingUp, Users } from 'lucide-react';

const services = [
  {
    icon: Store,
    title: 'Store Management',
    description: 'Comprehensive retail management solutions that streamline operations, inventory, and customer experiences across all touchpoints.',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80'
  },
  {
    icon: Package,
    title: 'Inventory Solutions',
    description: 'Real-time inventory tracking and management systems that optimize stock levels and reduce operational costs effectively.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80'
  },
  {
    icon: TrendingUp,
    title: 'Sales Analytics',
    description: 'Advanced analytics and reporting tools that provide actionable insights to drive growth and improve decision-making.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'
  },
  {
    icon: Users,
    title: 'Customer Engagement',
    description: 'Build lasting relationships with personalized customer experiences and loyalty programs that drive repeat business.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive retail solutions tailored to meet the evolving needs of modern businesses and consumers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <div className="bg-white p-3 rounded-xl shadow-lg">
                      <Icon className="w-8 h-8 text-blue-600" />
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}