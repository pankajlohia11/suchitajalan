import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const GetInvolvedSection = () => {
  const handleEmailClick = () => {
    window.location.href = 'mailto:info@suchitajalan.ca';
  };

  return (
    <section id="get-involved" className="py-20 bg-white" data-testid="get-involved-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Get Involved
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            This campaign is powered by people like you. Together, we can create real change.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="hover:shadow-lg transition-shadow duration-300" data-testid="volunteer-card">
            <CardHeader>
              <div className="w-12 h-12 bg-conservative-blue/10 rounded-lg flex items-center justify-center text-conservative-blue mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <CardTitle className="text-xl font-bold">Volunteer</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Join our team of dedicated volunteers working to bring common sense leadership to Brampton East.
              </p>
              <Button
                onClick={handleEmailClick}
                className="w-full bg-conservative-blue hover:bg-conservative-blue/90"
                data-testid="volunteer-button"
              >
                Sign Up to Volunteer
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300" data-testid="spread-word-card">
            <CardHeader>
              <div className="w-12 h-12 bg-conservative-blue/10 rounded-lg flex items-center justify-center text-conservative-blue mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
              </div>
              <CardTitle className="text-xl font-bold">Spread the Word</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Share our message on social media and talk to your neighbors about putting Canada First.
              </p>
              <Button
                onClick={handleEmailClick}
                variant="outline"
                className="w-full border-conservative-blue text-conservative-blue hover:bg-conservative-blue/10"
                data-testid="spread-word-button"
              >
                Get Materials
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300" data-testid="donate-card">
            <CardHeader>
              <div className="w-12 h-12 bg-conservative-blue/10 rounded-lg flex items-center justify-center text-conservative-blue mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <CardTitle className="text-xl font-bold">Donate</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Support our campaign with an e-transfer to info@suchitajalan.ca. Every dollar helps us reach more voters.
              </p>
              <Button
                onClick={handleEmailClick}
                className="w-full bg-conservative-blue hover:bg-conservative-blue/90"
                data-testid="donate-button"
              >
                Contribute Now
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300" data-testid="subscribe-card">
            <CardHeader>
              <div className="w-12 h-12 bg-conservative-blue/10 rounded-lg flex items-center justify-center text-conservative-blue mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <CardTitle className="text-xl font-bold">Stay Updated</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Subscribe to our newsletter for the latest campaign news, events, and ways to get involved.
              </p>
              <Button
                onClick={handleEmailClick}
                variant="outline"
                className="w-full border-conservative-blue text-conservative-blue hover:bg-conservative-blue/10"
                data-testid="subscribe-button"
              >
                Subscribe
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default GetInvolvedSection;
