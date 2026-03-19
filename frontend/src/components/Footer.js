import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-conservative-blue text-white py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Suchita Jalan</h3>
            <p className="text-white/80">
              Conservative nomination candidate for Brampton East
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-white/80 hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#platform" className="text-white/80 hover:text-white transition-colors">
                  Platform
                </a>
              </li>
              <li>
                <a href="#get-involved" className="text-white/80 hover:text-white transition-colors">
                  Get Involved
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/80 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-white/80">
              <li>
                <a href="mailto:info@suchitajalan.ca" className="hover:text-white transition-colors">
                  info@suchitajalan.ca
                </a>
              </li>
              <li>
                <a href="tel:647-325-2991" className="hover:text-white transition-colors">
                  647-325-2991
                </a>
              </li>
              <li>Website: suchitajalan.ca</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/20 pt-8 text-center text-white/70">
          <p>&copy; 2026 Suchita Jalan. All rights reserved.</p>
          <p className="mt-2 text-sm">Conservative nomination candidate for Brampton East</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
