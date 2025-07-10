import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-primaryColor text-white pt-12 pb-6">
      <div className="max-w-[1480px] mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand + Description */}
        <div>
          <h2 className="text-2xl font-bold mb-2">EstateMart</h2>
          <p className="text-sm text-gray-200">
            Your trusted partner in finding the perfect property. Where dreams
            meet realty.
          </p>
          <div className="flex gap-3 mt-4 text-white">
            <a
              href="#"
              className="border border-white p-2 rounded-full hover:bg-white hover:text-emerald-700 transition"
            >
              <FaXTwitter />
            </a>
            <a
              href="#"
              className="border border-white p-2 rounded-full hover:bg-white hover:text-emerald-700 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="border border-white p-2 rounded-full hover:bg-white hover:text-emerald-700 transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="border border-white p-2 rounded-full hover:bg-white hover:text-emerald-700 transition"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Useful Links</h3>
          <ul className="space-y-2 text-sm text-gray-100">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About us</Link>
            </li>
            <li>
              <Link to="/services">Services</Link>
            </li>
            <li>
              <Link to="/terms">Terms of Service</Link>
            </li>
            <li>
              <Link to="/privacy">Privacy Policy</Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Our Services</h3>
          <ul className="space-y-2 text-sm text-gray-100">
            <li>Property Listing</li>
            <li>Property Verification</li>
            <li>Offer Management</li>
            <li>Agent Support</li>
            <li>Real Estate Marketing</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <p className="text-sm text-gray-100">
            A108 Adam Street
            <br />
            New York, NY 535022
            <br />
            United States
          </p>
          <p className="mt-2 text-sm">
            <strong>Phone:</strong> +1 5589 55488 55
          </p>
          <p className="text-sm">
            <strong>Email:</strong> info@estatemart.com
          </p>
        </div>
      </div>

      <div className="border-t border-emerald-600 mt-8 pt-4 text-center text-sm text-gray-200">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold">EstateMart</span>. All Rights Reserved.
        <br />
        Designed by{" "}
        <a
          href="https://mohammed-abdullah0604.netlify.app"
          target="_blank"
          className="underline hover:text-white"
        >
          Mohammed Abdullah
        </a>
      </div>
    </footer>
  );
};

export default Footer;
