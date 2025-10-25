import { Facebook, Twitter, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white to-gray-50 py-12 px-6">
      <div className="max-w-6xl mx-auto text-center space-y-6">
        <p className="text-gray-500 text-sm">
          © 2025 All rights reserved.
        </p>

        <div className="flex justify-center gap-6">
          <a
            href="https://web.facebook.com/people/Nisr-Market/61581199153646/"
            className="w-10 h-10 bg-gray-200 hover:bg-pink-500 rounded-full flex items-center justify-center transition-colors group"
            aria-label="Facebook"
          >
            <Facebook className="w-5 h-5 text-gray-600 group-hover:text-white" />
          </a>
          <a
            href="https://x.com/nisrmarket"
            className="w-10 h-10 bg-gray-200 hover:bg-pink-500 rounded-full flex items-center justify-center transition-colors group"
            aria-label="Twitter"
          >
            <Twitter className="w-5 h-5 text-gray-600 group-hover:text-white" />
          </a>
          <a
            href="https://www.youtube.com/@nisrmarket"
            className="w-10 h-10 bg-gray-200 hover:bg-pink-500 rounded-full flex items-center justify-center transition-colors group"
            aria-label="YouTube"
          >
            <Youtube className="w-5 h-5 text-gray-600 group-hover:text-white" />
          </a>
          
          {/* <a
            href="#"
            className="w-10 h-10 bg-gray-200 hover:bg-pink-500 rounded-full flex items-center justify-center transition-colors group"
            aria-label="Instagram"
          > 
            
            <Instagram className="w-5 h-5 text-gray-600 group-hover:text-white" />
          </a>
          */}
          <a
            href="mailto:nisrmarket@gmail.com"
            className="w-10 h-10 bg-gray-200 hover:bg-pink-500 rounded-full flex items-center justify-center transition-colors group"
            aria-label="Email"
          >
            <Mail className="w-5 h-5 text-gray-600 group-hover:text-white" />
          </a>
        </div>
      </div>
    </footer>
  );
}
