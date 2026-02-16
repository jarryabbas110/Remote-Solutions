import React from 'react';
import { Linkedin, Twitter, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-dark-secondary border-t border-light-subtle dark:border-dark-subtle transition-colors duration-300">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand Column */}
          <div className="space-y-6">
            <img src="/logo-2-2.jpg" alt="RemoteSolutions" className="h-10 mb-4 rounded-lg" />
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Building and operating dedicated offshore engineering teams for tech companies. We handle the infrastructure so you can focus on the product.
            </p>
            <div className="flex space-x-4">
              <SocialLink href="https://linkedin.com" icon={<Linkedin size={18} />} label="LinkedIn" />
              <SocialLink href="https://twitter.com" icon={<Twitter size={18} />} label="Twitter" />
              <SocialLink href="mailto:hello@remotesolutions.com" icon={<Mail size={18} />} label="Email" />
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-6">Company</h4>
            <ul className="space-y-3">
              <FooterLink onClick={() => onNavigate('about')}>About Us</FooterLink>
              <FooterLink onClick={() => onNavigate('our-model')}>Our Model</FooterLink>
              <FooterLink onClick={() => onNavigate('pricing')}>Pricing</FooterLink>
              {/* <FooterLink onClick={() => onNavigate('careers')}>Careers</FooterLink>
              <FooterLink onClick={() => onNavigate('blog')}>Blog</FooterLink> */}
              <FooterLink onClick={() => onNavigate('contact')}>Contact</FooterLink>
            </ul>
          </div>

          {/* USA Office */}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              USA Office
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  8 Jackson Pl,<br />Moonachie, NJ 07074
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-primary shrink-0" />
                <a href="tel:+15042748106" className="text-sm text-gray-600 dark:text-gray-400 hover:text-brand-primary transition-colors">
                  +1 (504) 274-8106
                </a>
              </div>
            </div>
          </div>

          {/* Pakistan Office */}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              Pakistan Office
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  4th Floor, The Interlace,<br />I-8 Markaz, Islamabad
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-primary shrink-0" />
                <a href="tel:+923325434149" className="text-sm text-gray-600 dark:text-gray-400 hover:text-brand-primary transition-colors">
                  +92 332 5434149
                </a>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-light-subtle dark:border-dark-subtle flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-500">
            © {currentYear} RemoteSolutions. All rights reserved.
          </p>
          <div className="flex gap-6">
            <button className="text-sm text-gray-500 dark:text-gray-500 hover:text-brand-primary transition-colors">Privacy Policy</button>
            <button className="text-sm text-gray-500 dark:text-gray-500 hover:text-brand-primary transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialLink: React.FC<{ href: string; icon: React.ReactNode; label: string }> = ({ href, icon, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="p-2.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-brand-primary hover:text-white dark:hover:bg-brand-primary dark:hover:text-white transition-all duration-300"
    aria-label={label}
  >
    {icon}
  </a>
);

const FooterLink: React.FC<{ onClick: () => void; children: React.ReactNode }> = ({ onClick, children }) => (
  <li>
    <button
      onClick={onClick}
      className="text-sm text-gray-600 dark:text-gray-400 hover:text-brand-primary hover:translate-x-1 transition-all duration-300 block"
    >
      {children}
    </button>
  </li>
);
