import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <GraduationCap className="h-8 w-8 text-blue-400" />
              <span className="font-bold text-xl">StudyAbroad BD</span>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Your trusted partner for overseas education. We help Bangladeshi students achieve their dreams of studying abroad.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-gray-300 hover:text-blue-400 cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-gray-300 hover:text-blue-400 cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-gray-300 hover:text-blue-400 cursor-pointer transition-colors" />
              <Youtube className="h-5 w-5 text-gray-300 hover:text-blue-400 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/services" className="text-gray-300 hover:text-blue-400 transition-colors">Our Services</Link></li>
              <li><Link to="/destinations" className="text-gray-300 hover:text-blue-400 transition-colors">Study Destinations</Link></li>
              <li><Link to="/calculators" className="text-gray-300 hover:text-blue-400 transition-colors">Cost Calculator</Link></li>
              <li><Link to="/partners" className="text-gray-300 hover:text-blue-400 transition-colors">Partner Universities</Link></li>
              <li><Link to="/apply" className="text-gray-300 hover:text-blue-400 transition-colors">Free Consultation</Link></li>
            </ul>
          </div>

          {/* Study Destinations */}
          <div className="col-span-1">
            <h3 className="font-semibold text-lg mb-4">Popular Destinations</h3>
            <ul className="space-y-2">
              <li><Link to="/destinations/uk" className="text-gray-300 hover:text-blue-400 transition-colors">United Kingdom</Link></li>
              <li><Link to="/destinations/usa" className="text-gray-300 hover:text-blue-400 transition-colors">United States</Link></li>
              <li><Link to="/destinations/canada" className="text-gray-300 hover:text-blue-400 transition-colors">Canada</Link></li>
              <li><Link to="/destinations/australia" className="text-gray-300 hover:text-blue-400 transition-colors">Australia</Link></li>
              <li><Link to="/destinations/japan" className="text-gray-300 hover:text-blue-400 transition-colors">Japan</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1">
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-0.5" />
                <p className="text-gray-300 text-sm leading-relaxed">
                  123 Dhanmondi Road<br />
                  Dhaka 1205, Bangladesh
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <p className="text-gray-300">+880 1711 123456</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <p className="text-gray-300">info@studyabroadbd.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © 2025 StudyAbroad BD. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;