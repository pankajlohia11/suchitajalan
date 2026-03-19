import React from 'react';

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden" data-testid="about-section">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-gray-50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="inline-block mb-6">
              <span className="text-conservative-blue font-bold text-sm tracking-widest uppercase border-b-2 border-conservative-blue pb-2">About the Candidate</span>
            </div>
            
            <h2 className="text-5xl lg:text-6xl font-black text-gray-900 mb-8 leading-tight">
              Meet
              <span className="block text-conservative-blue mt-2">Suchita Jalan</span>
            </h2>
            
            <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
              <p className="text-xl font-medium text-gray-900">
                For the past decade, I have been proud to call Brampton my home. It is here that my spouse and I are raising our two children, and it is here that I have built my career as a commercial real estate broker, educator, and entrepreneur.
              </p>
              
              <div className="border-l-4 border-conservative-blue pl-6 my-8">
                <h3 className="font-bold text-2xl text-gray-900 mb-4">
                  My Commitment to Our Movement
                </h3>
                <p className="text-gray-700">
                  I don't just talk about our values—I work for them. My dedication to the Conservative Party is proven through action. I served as a Candidate in the previous general election and have supported numerous campaigns across the GTA to help elect Conservative voices. I am also a proud member of the Canadian Conservative Women's Association (CCWA).
                </p>
              </div>
              
              <p>
                I've actively participated in Brampton townhalls with our MPs, supporting initiatives like Bill C-242 and fighting against the Liberals' Bill C-11. I've worked alongside our Leader over the past few years to strengthen our grassroots presence and engage our diverse communities.
              </p>
              
              <div className="bg-gradient-to-r from-conservative-blue/5 to-blue-50 p-8 rounded-2xl my-8">
                <h3 className="font-bold text-2xl text-gray-900 mb-4">
                  A Strong Voice for Brampton East
                </h3>
                <p className="text-gray-700 mb-4">
                  Brampton East is at a breaking point and needs a representative who understands the struggle of everyday Canadians. I am running to put Canada First and bring common sense back to Ottawa.
                </p>
                <p className="text-2xl font-bold text-conservative-blue italic">
                  "Together, let's bring it home."
                </p>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 relative">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-conservative-blue/20 to-blue-400/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
              <div className="absolute inset-0 bg-conservative-blue/5 rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform duration-300"></div>
              <img
                src="https://customer-assets.emergentagent.com/job_suchita-conservative/artifacts/pn9yw8x7_WhatsApp%20Image%202026-03-19%20at%2021.34.24.jpeg"
                alt="Suchita Jalan"
                className="relative rounded-3xl shadow-2xl w-full h-auto transform group-hover:scale-[1.02] transition-transform duration-300"
                data-testid="about-image"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl">
                <p className="text-conservative-blue font-black text-4xl">10+</p>
                <p className="text-gray-600 font-semibold text-sm">Years in Brampton</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
