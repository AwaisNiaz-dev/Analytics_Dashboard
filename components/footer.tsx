import React from 'react'
import Link from 'next/link'
import { Facebook, Twitter, Linkedin, Mail, MessageCircle } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company */}
          <div>
            <h3 className="font-bold text-lg mb-4">Sales Analytics</h3>
            <p className="text-blue-200 text-sm">
              Advanced analytics dashboard for real-time sales insights.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:text-blue-300 transition">
                  Analytics
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-300 transition">
                  Reporting
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-300 transition">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-300 transition">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#about" className="hover:text-blue-300 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#products" className="hover:text-blue-300 transition">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-blue-300 transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-300 transition">
                  Privacy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4 mb-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-300 transition"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-300 transition"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-300 transition"
              >
                <Linkedin size={20} />
              </a>
            </div>

            {/* WhatsApp & Email */}
            <div className="space-y-2">
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-blue-300 transition text-sm"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
              <a
                href="mailto:contact@salesanalytics.com"
                className="flex items-center gap-2 hover:text-blue-300 transition text-sm"
              >
                <Mail size={18} />
                Email
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-blue-200 text-sm">
              &copy; 2024 Sales Analytics. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0 text-sm">
              <Link href="#" className="hover:text-blue-300 transition">
                Terms of Service
              </Link>
              <Link href="#" className="hover:text-blue-300 transition">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-blue-300 transition">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
