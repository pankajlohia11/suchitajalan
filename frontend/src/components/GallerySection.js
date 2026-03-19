import React from 'react';

const GallerySection = () => {
  const galleryImages = [
    {
      src: 'https://customer-assets.emergentagent.com/job_suchita-conservative/artifacts/ohxtpkyu_WhatsApp%20Image%202026-03-19%20at%2021.31.52%20%281%29.jpeg',
      alt: 'Suchita Jalan with Conservative Leader at convention',
      caption: 'Conservative Party Convention'
    },
    {
      src: 'https://customer-assets.emergentagent.com/job_suchita-conservative/artifacts/6iz6geqy_WhatsApp%20Image%202026-03-19%20at%2021.31.52%20%282%29.jpeg',
      alt: 'Suchita Jalan with Conservative Leader',
      caption: 'Meeting with Party Leadership'
    },
    {
      src: 'https://customer-assets.emergentagent.com/job_suchita-conservative/artifacts/nubru891_WhatsApp%20Image%202026-03-19%20at%2021.31.52%20%283%29.jpeg',
      alt: 'Suchita Jalan at community BBQ',
      caption: 'Community BBQ Event'
    },
    {
      src: 'https://customer-assets.emergentagent.com/job_suchita-conservative/artifacts/wyotpn2u_WhatsApp%20Image%202026-03-19%20at%2021.31.52.jpeg',
      alt: 'Suchita Jalan with Conservative Leader',
      caption: 'Campaign Trail'
    },
    {
      src: 'https://customer-assets.emergentagent.com/job_suchita-conservative/artifacts/0u4oy6sf_WhatsApp%20Image%202026-03-19%20at%2021.33.19.jpeg',
      alt: 'Suchita Jalan with seniors - Canada First',
      caption: 'Canada First - Community Outreach'
    },
    {
      src: 'https://customer-assets.emergentagent.com/job_suchita-conservative/artifacts/pn9yw8x7_WhatsApp%20Image%202026-03-19%20at%2021.34.24.jpeg',
      alt: 'Suchita Jalan - Professional Portrait',
      caption: 'Ready to Serve Brampton East'
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-white relative overflow-hidden" data-testid="gallery-section">
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="text-conservative-blue font-bold text-sm tracking-widest uppercase border-b-2 border-conservative-blue pb-2">Campaign Trail</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-black text-gray-900 mb-6">
            On the Ground in
            <span className="block text-conservative-blue mt-2">Brampton East</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Moments from community events, town halls, and meetings with constituents
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              data-testid={`gallery-item-${index}`}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-bold text-lg">{image.caption}</p>
                </div>
              </div>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className="w-5 h-5 text-conservative-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 text-lg">
            Want to see more from the campaign trail? Follow our journey and stay updated on upcoming events.
          </p>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
