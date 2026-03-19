import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const GetInvolvedSection = () => {
  const handleEmailClick = () => {
    window.location.href = 'mailto:info@suchitajalan.ca';
  };

  const actions = [
    {
      title: 'Volunteer',
      description: 'Join our team of dedicated volunteers working to bring common sense leadership to Brampton East.',
      icon: '👥',
      buttonText: 'Sign Up to Volunteer',
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Spread the Word',
      description: 'Share our message on social media and talk to your neighbors about putting Canada First.',
      icon: '📢',
      buttonText: 'Get Materials',
      gradient: 'from-purple-500 to-purple-600',
      variant: 'outline',
    },
    {
      title: 'Donate',
      description: 'Support our campaign with an e-transfer to info@suchitajalan.ca. Every dollar helps us reach more voters.',
      icon: '💝',
      buttonText: 'Contribute Now',
      gradient: 'from-red-500 to-red-600',
    },
    {
      title: 'Stay Updated',
      description: 'Subscribe to our newsletter for the latest campaign news, events, and ways to get involved.',
      icon: '📬',
      buttonText: 'Subscribe',
      gradient: 'from-green-500 to-green-600',
      variant: 'outline',
    },
  ];

  return (
    <section id="get-involved" className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden" data-testid="get-involved-section">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
        <div className="absolute top-20 left-20 w-72 h-72 bg-conservative-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="text-conservative-blue font-bold text-sm tracking-widest uppercase border-b-2 border-conservative-blue pb-2">Join the Movement</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-black text-gray-900 mb-6">
            Get Involved
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            This campaign is powered by people like you. Together, we can create real change and bring common sense back to Ottawa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {actions.map((action, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white overflow-hidden hover:-translate-y-2"
              data-testid={`${action.title.toLowerCase().replace(' ', '-')}-card`}
            >
              <CardContent className="p-8">
                <div className={`w-20 h-20 bg-gradient-to-br ${action.gradient} rounded-2xl flex items-center justify-center text-4xl mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                  {action.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{action.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{action.description}</p>
                <Button
                  onClick={handleEmailClick}
                  className={action.variant === 'outline' 
                    ? 'w-full border-2 border-conservative-blue text-conservative-blue hover:bg-conservative-blue hover:text-white bg-transparent font-bold py-6 rounded-xl transition-all duration-300'
                    : 'w-full bg-conservative-blue hover:bg-blue-700 text-white font-bold py-6 rounded-xl hover:shadow-xl transition-all duration-300'}
                  data-testid={`${action.title.toLowerCase().replace(' ', '-')}-button`}
                >
                  {action.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-conservative-blue via-blue-700 to-conservative-blue p-12 rounded-3xl shadow-2xl text-center">
          <h3 className="text-3xl font-black text-white mb-4">
            Ready to Make a Difference?
          </h3>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Every action counts. Whether you volunteer, donate, or simply share our message, you're helping build a better future for Brampton East.
          </p>
          <Button
            onClick={handleEmailClick}
            size="lg"
            className="bg-white text-conservative-blue hover:bg-gray-100 font-bold px-12 py-7 text-lg rounded-xl shadow-xl hover:scale-105 transition-all duration-300"
          >
            Contact Us Today
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GetInvolvedSection;
