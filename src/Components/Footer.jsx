import React from 'react'
import { 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaInstagram, 
  FaYoutube,
  FaWhatsapp
} from 'react-icons/fa'
import { 
  HiOutlineMail, 
  HiOutlinePhone, 
  HiOutlineLocationMarker 
} from 'react-icons/hi'
import { IoSendSharp } from 'react-icons/io5'
import { BsArrowRight } from 'react-icons/bs'
import { GiWaterDrop } from 'react-icons/gi'
import { Link } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Our Products', href: '/products' },
    
    { name: 'Contact Us', href: '/contact' },
  ]

  const products = [
    { name: 'End Suction Process Pump', href: '/products' },
    { name: 'Solid Handling Pump', href: '/products' },
    { name: 'Split Case Pump', href: '/products' },
    { name: 'Mixed Flow Pump', href: '/products' },
    { name: 'Self Priming Pump', href: '/products' },
    { name: 'Vacuum Pump', href: '/products' },
    { name: 'Screw Pump', href: '/products' },
  ]

  const legalLinks = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Refund Policy', href: '#' },
  ]

  const socialLinks = [
    { icon: FaFacebookF, href: '#', label: 'Facebook' },
    { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
    { icon: FaInstagram, href: '#', label: 'Instagram' },
    { icon: FaYoutube, href: '#', label: 'YouTube' },
    { icon: FaWhatsapp, href: 'https://wa.me/919370855800', label: 'WhatsApp' },
  ]

  return (
    <footer className="bg-softBlack">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          
          {/* Column 1: Company Info & Contact Details */}
          <div>
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className='w-[200px] h-[80px] rounded-xl overflow-hidden'>
                <img src="/zk tech Logo-1.jpeg" alt="" className='w-full h-full object-cover'/>
              </div>
            </div>

            {/* Short Description */}
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              Leading manufacturer of industrial pumps and spares. Powering industries 
              across India with reliable, efficient pumping solutions.
            </p>

            {/* Contact Details */}
            <div className="space-y-4">
              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 flex items-center justify-center rounded-lg 
                              bg-PrimaryBlue text-white flex-shrink-0 mt-0.5">
                  <HiOutlineLocationMarker className="text-lg" />
                </div>
                <p className="text-white text-sm leading-relaxed">
                  249/2, Mahaveer Nagar, Vakhar Bhag,<br />
                  Juna Budhgaon Road, Sangli - 416416<br />
                  Maharashtra, India
                </p>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 flex items-center justify-center rounded-lg 
                              bg-primarygreen text-white flex-shrink-0">
                  <HiOutlinePhone className="text-lg" />
                </div>
                <div className="flex flex-col">
                  <a href="tel:+919370855800" 
                     className="text-white text-sm hover:text-primaryOrange transition-colors duration-300">
                    +91 93708 55800
                  </a>
                  <a href="tel:+917972683567" 
                     className="text-white text-sm hover:text-primaryOrange transition-colors duration-300 mt-1">
                    +91 79726 83567
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 flex items-center justify-center rounded-lg 
                              bg-primaryOrange text-white flex-shrink-0">
                  <HiOutlineMail className="text-lg" />
                </div>
                <a href="mailto:info.jktechnology@gmail.com" 
                   className="text-white text-sm hover:text-primaryOrange transition-colors duration-300">
                  info.jktechnology@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 relative inline-block">
              Quick Links
              <span className="absolute bottom-[-8px] left-0 w-10 h-0.5 bg-primaryOrange"></span>
            </h4>
            <ul className="space-y-3 mt-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-white text-sm hover:text-primaryOrange
                             transition-all duration-300 flex items-center gap-2 group"
                  >
                    <BsArrowRight className="text-xs opacity-0 group-hover:opacity-100 
                                           transition-all duration-300 text-primaryOrange" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Products */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 relative inline-block">
              Our Products
              <span className="absolute bottom-[-8px] left-0 w-10 h-0.5 bg-primarygreen"></span>
            </h4>
            <ul className="space-y-3 mt-2">
              {products.map((product, index) => (
                <li key={index}>
                  <Link
                    to={product.href}
                    className="text-white text-sm hover:text-primarygreen
                             transition-all duration-300 flex items-center gap-2 group"
                  >
                    <BsArrowRight className="text-xs opacity-0 group-hover:opacity-100 
                                           transition-all duration-300 text-primarygreen" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {product.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Subscribe & Social Media */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 relative inline-block">
              Stay Connected
              <span className="absolute bottom-[-8px] left-0 w-10 h-0.5 bg-PrimaryBlue"></span>
            </h4>
            
            {/* Subscribe Section */}
            <p className="text-white text-sm mb-4 mt-2">
              Subscribe to get latest updates on products & offers.
            </p>
            
            <div className="space-y-3 mb-8">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-3 bg-white/10 text-white border border-white/20
                         placeholder-white/50 rounded-lg focus:outline-none 
                         focus:border-PrimaryBlue focus:bg-white/15
                         text-sm transition-all duration-300"
              />
              <button
                className="w-full flex items-center justify-center gap-2 px-5 py-3 
                         bg-primaryOrange text-white font-semibold rounded-lg 
                         hover:bg-primaryOrange/90 transition-all duration-300 
                         hover:shadow-lg hover:shadow-primaryOrange/25 cursor-pointer"
              >
                Subscribe Now
                <IoSendSharp className="text-base" />
              </button>
            </div>

            {/* Social Media */}
            <div>
              <p className="text-white text-sm mb-4">Follow us on</p>
              <div className="flex items-center gap-2 flex-wrap">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-lg 
                             bg-white/10 text-white hover:bg-PrimaryBlue border border-white/10
                             transition-all duration-300 hover:scale-105 hover:border-PrimaryBlue"
                  >
                    <social.icon className="text-base" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-white/70 text-sm text-center md:text-left">
              © {currentYear} <span className="text-primaryOrange font-semibold">JK TECHNOLOGY</span>. 
              All rights reserved.
            </p>

            {/* Legal Links */}
            <div className="flex items-center gap-6">
              {legalLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-white/70 hover:text-white text-sm 
                           transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Accent Bar */}
      <div className="h-1 flex">
        <div className="w-1/3 bg-PrimaryBlue"></div>
        <div className="w-1/3 bg-primaryOrange"></div>
        <div className="w-1/3 bg-primarygreen"></div>
      </div>
    </footer>
  )
}

export default Footer