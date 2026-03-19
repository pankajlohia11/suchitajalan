import React from 'react';

const GallerySection = () => {
  const galleryImages = [
    {
      src: 'https://customer-assets.emergentagent.com/job_suchita-conservative/artifacts/pn9yw8x7_WhatsApp%20Image%202026-03-19%20at%2021.34.24.jpeg',
      alt: 'Suchita Jalan - Professional Portrait',
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-gray-50" data-testid="gallery-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Gallery
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Moments from the campaign trail and community events
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300 group"
              data-testid={`gallery-item-${index}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-conservative-blue/0 group-hover:bg-conservative-blue/10 transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
