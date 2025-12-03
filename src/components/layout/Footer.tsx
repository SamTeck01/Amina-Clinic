import { Link } from "react-router-dom";
import {
  Eye,
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-beige-800 text-beige-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Clinic Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Eye className="h-8 w-8 text-beige-300" />
              <span className="text-xl font-bold">Amina Clinic</span>
            </div>
            <p className="text-sm text-beige-200">
              Your trusted partner for comprehensive eye care and medical
              supplies.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-beige-300 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-beige-300 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-beige-300 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/#services"
                  className="text-beige-200 hover:text-beige-300 transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/#doctors"
                  className="text-beige-200 hover:text-beige-300 transition-colors"
                >
                  Our Doctors
                </a>
              </li>
              <li>
                <Link
                  to="/shop"
                  className="text-beige-200 hover:text-beige-300 transition-colors"
                >
                  Shop
                </Link>
              </li>
              <li>
                <a
                  href="/#contact"
                  className="text-beige-200 hover:text-beige-300 transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-beige-200">Eye Examinations</li>
              <li className="text-beige-200">Vision Testing</li>
              <li className="text-beige-200">Prescription Eyeglasses</li>
              <li className="text-beige-200">Eye Treatment</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-beige-300 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-beige-200">
                  123 Health Street, Medical District, City 12345
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-beige-300 flex-shrink-0" />
                <span className="text-sm text-beige-200">
                  +1 (555) 123-4567
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-beige-300 flex-shrink-0" />
                <span className="text-sm text-beige-200">
                  info@aminaclinic.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-beige-700 mt-8 pt-8 text-center text-sm text-beige-300">
          <p>
            &copy; {new Date().getFullYear()} Amina Clinic. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
