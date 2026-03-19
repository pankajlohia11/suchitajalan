import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Contact Us
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Have questions or want to get in touch? Reach out to Suchita and her team.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card className="hover:shadow-lg transition-shadow duration-300" data-testid="email-card">
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 bg-conservative-blue/10 rounded-lg flex items-center justify-center text-conservative-blue mb-4 mx-auto">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Email</h3>
              <a
                href="mailto:info@suchitajalan.ca"
                className="text-conservative-blue hover:underline"
                data-testid="contact-email-link"
              >
                info@suchitajalan.ca
              </a>
              <p className="text-sm text-gray-600 mt-2">For donations: E-transfer</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300" data-testid="phone-card">
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 bg-conservative-blue/10 rounded-lg flex items-center justify-center text-conservative-blue mb-4 mx-auto">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Phone</h3>
              <a
                href="tel:647-325-2991"
                className="text-conservative-blue hover:underline text-lg"
                data-testid="contact-phone-link"
              >
                647-325-2991
              </a>
              <p className="text-sm text-gray-600 mt-2">Let's talk!</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300" data-testid="location-card">
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 bg-conservative-blue/10 rounded-lg flex items-center justify-center text-conservative-blue mb-4 mx-auto">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Location</h3>
              <p className="text-gray-700 font-semibold">Brampton East</p>
              <p className="text-gray-600">Ontario, Canada</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
