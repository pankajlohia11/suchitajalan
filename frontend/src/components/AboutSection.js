import React from 'react';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gray-50" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Meet Suchita Jalan
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                For the past decade, I have been proud to call Brampton my home. It is here that my spouse and I are raising our two children, and it is here that I have built my career as a commercial real estate broker, educator, and entrepreneur.
              </p>
              <p className="font-semibold text-gray-900 text-lg mt-6">
                My Commitment to Our Movement
              </p>
              <p>
                I don't just talk about our values—I work for them. My dedication to the Conservative Party is proven through action. I served as a Candidate in the previous general election and have supported numerous campaigns across the GTA to help elect Conservative voices. I am also a proud member of the Canadian Conservative Women's Association (CCWA).
              </p>
              <p>
                I've actively participated in Brampton townhalls with our MPs, supporting initiatives like Bill C-242 and fighting against the Liberals' Bill C-11. I've worked alongside our Leader over the past few years to strengthen our grassroots presence and engage our diverse communities.
              </p>
              <p className="font-semibold text-gray-900 text-lg mt-6">
                A Strong Voice for Brampton East
              </p>
              <p>
                Brampton East is at a breaking point and needs a representative who understands the struggle of everyday Canadians. I am running to put Canada First and bring common sense back to Ottawa.
              </p>
              <p className="italic text-conservative-blue font-semibold text-xl mt-6">
                "Together, let's bring it home."
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-conservative-blue/10 rounded-lg transform rotate-3"></div>
              <img
                src="https://customer-assets.emergentagent.com/job_suchita-conservative/artifacts/pn9yw8x7_WhatsApp%20Image%202026-03-19%20at%2021.34.24.jpeg"
                alt="Suchita Jalan"
                className="relative rounded-lg shadow-2xl w-full h-auto"
                data-testid="about-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
