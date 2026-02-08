import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black/90 backdrop-blur-md text-white p-8 ">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Logo / Name */}
        <div className="flex flex-col items-center md:items-start">
          <p className="text-yellow-400 font-bold text-xl">My Restaurant</p>
          <p className="text-white/70 text-sm">&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a href="#" className="text-white/80 hover:text-yellow-400 transition-colors">
            <FaFacebookF />
          </a>
          <a href="#" className="text-white/80 hover:text-yellow-400 transition-colors">
            <FaTwitter />
          </a>
          <a href="#" className="text-white/80 hover:text-yellow-400 transition-colors">
            <FaInstagram />
          </a>
        </div>

        {/* Optional Contact Info */}
        <div className="text-center md:text-right text-white/70 text-sm">
          <p>+93 700 123 456</p>
          <p>info@restaurant.com</p>
        </div>
      </div>
    </footer>
  );
}
