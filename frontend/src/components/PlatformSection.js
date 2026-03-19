import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const platformItems = [
  {
    title: 'Ending the Crime Wave',
    description: 'Restoring safety to our streets and communities. Supporting law enforcement and implementing tough-on-crime policies to protect families.',
    icon: '🛡️',
    color: 'from-red-500 to-red-600',
  },
  {
    title: 'Fixing the Housing Crisis',
    description: 'Making the dream of homeownership attainable again for hard-working Canadians. Building more homes and cutting red tape.',
    icon: '🏠',
    color: 'from-blue-500 to-blue-600',
  },
  {
    title: 'Restoring Affordability',
    description: 'Fighting the inflationary taxes that are hurting our families. Axing the carbon tax and reducing the cost of living.',
    icon: '💰',
    color: 'from-green-500 to-green-600',
  },
  {
    title: 'Economic Opportunity',
    description: 'Creating jobs and supporting small businesses. Building a strong economy that works for everyone.',
    icon: '📈',
    color: 'from-purple-500 to-purple-600',
  },
  {
    title: 'Supporting Families',
    description: 'Putting families first with policies that strengthen communities and support working parents.',
    icon: '❤️',
    color: 'from-pink-500 to-pink-600',
  },
  {
    title: 'Brampton East First',
    description: 'Fighting for our community in Ottawa. Ensuring Brampton East has a strong voice at the federal level.',
    icon: '📍',
    color: 'from-indigo-500 to-indigo-600',
  },
];

const PlatformSection = () => {
  return (
    <section id="platform" className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden" data-testid="platform-section">
      <div className="absolute top-0 right-0 w-96 h-96 bg-conservative-blue/5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="text-conservative-blue font-bold text-sm tracking-widest uppercase border-b-2 border-conservative-blue pb-2">Our Vision</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-black text-gray-900 mb-6">
            Common Sense for
            <span className="block text-conservative-blue mt-2">Brampton East</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Putting Canada First with policies that address the real issues facing our community.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {platformItems.map((item, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white overflow-hidden hover:-translate-y-2"
              data-testid={`platform-card-${index}`}
            >
              <CardContent className="p-8">
                <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center text-3xl mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-conservative-blue transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
                <div className="mt-6 flex items-center text-conservative-blue font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-conservative-blue to-blue-700 text-white px-12 py-6 rounded-2xl shadow-xl">
            <p className="text-2xl font-black">PUTTING CANADA FIRST</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformSection;
