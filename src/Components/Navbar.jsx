import React, { useState, useEffect, useRef } from 'react';
import { 
  FiMenu, 
  FiX, 
  FiPhone, 
  FiMail, 
  FiChevronDown, 
  FiArrowRight,
  FiSettings 
} from 'react-icons/fi';
import { FaIndustry, FaAward } from 'react-icons/fa';
import { useNavbarHeight } from './NavbarContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  
  // Ref to measure navbar height
  const navbarRef = useRef(null);
  const { setNavbarHeight } = useNavbarHeight();

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Measure and update navbar height dynamically
  useEffect(() => {
    const updateHeight = () => {
      if (navbarRef.current) {
        const height = navbarRef.current.getBoundingClientRect().height;
        setNavbarHeight(height);
      }
    };

    // Initial measurement
    updateHeight();

    // Use ResizeObserver for dynamic height changes
    const resizeObserver = new ResizeObserver(() => {
      updateHeight();
    });

    if (navbarRef.current) {
      resizeObserver.observe(navbarRef.current);
    }

    // Also update on window resize
    window.addEventListener('resize', updateHeight);

    // Update when scroll state changes (affects navbar height)
    const timeoutId = setTimeout(updateHeight, 350); // After transition completes

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateHeight);
      clearTimeout(timeoutId);
    };
  }, [scrolled, setNavbarHeight]);

  const productCategories = [
    { name: 'End Suction Pumps', desc: 'JKD Series' },
    { name: 'Solid Handling Pumps', desc: 'JKS Series' },
    { name: 'Split Case Pumps', desc: 'JKU Series' },
    { name: 'Mixed Flow Pumps', desc: 'JKMF Series' },
    { name: 'Self Priming Pumps', desc: 'Industrial Grade' },
    { name: 'Spare Parts', desc: 'OEM Components' },
  ];

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { 
      name: 'Products', 
      href: '/products',
    },
    { name: 'Services', href: '#' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav ref={navbarRef} className="fixed w-full z-50 top-0">
      {/* Top Contact Bar - Hidden on mobile, visible on desktop */}
      <div className={`hidden lg:block bg-[#283890] text-white transition-all duration-300 ${scrolled ? 'h-0 overflow-hidden opacity-0' : 'h-auto py-2'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-8">
            <a href="tel:+919370855800" className="flex items-center gap-2 hover:text-[#D94441] transition-colors">
              <FiPhone className="text-[#D94441]" size={14} />
              <span className="font-medium">+91 93708 55800</span>
            </a>
            <a href="mailto:info.jktechnology@gmail.com" className="flex items-center gap-2 hover:text-[#D94441] transition-colors">
              <FiMail className="text-[#D94441]" size={14} />
              <span>info.jktechnology@gmail.com</span>
            </a>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 bg-[#256B5E]/20 px-3 py-1 rounded-full border border-[#256B5E]/30">
              <FaAward className="text-[#D94441]" size={14} />
              <span className="text-xs font-semibold uppercase tracking-wider">Made in India</span>
            </div>
            <span className="text-[#8E8E8E] text-xs">ISO 9001:2015 Certified</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className={`bg-white transition-all duration-300 ${scrolled ? 'shadow-xl py-2' : 'shadow-md py-4'}`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            
            {/* Logo Section */}
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="h-[60px] w-[200px]">
                <img src="/zk tech Logo-1.jpeg" alt="" className='h-full w-full object-contain'/>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <div 
                  key={link.name} 
                  className="relative group"
                  onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link 
                    to={link.href} 
                    className="flex items-center gap-1 py-2 text-[#393939] font-semibold hover:text-[#283890] transition-colors duration-300 text-sm uppercase tracking-wider"
                  >
                    {link.name}
                    {link.dropdown && (
                      <FiChevronDown 
                        className={`transition-transform duration-300 ${activeDropdown === link.name ? 'rotate-180' : ''}`} 
                        size={14} 
                      />
                    )}
                  </Link>
                  
                  {/* Animated Underline */}
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D94441] transition-all duration-300 group-hover:w-full"></div>

                  {/* Mega Dropdown for Products */}
                  {link.dropdown && activeDropdown === link.name && (
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 w-[600px] bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-100 animate-fade-in">
                      <div className="bg-gradient-to-r from-[#283890] to-[#283890]/95 text-white px-6 py-4 flex justify-between items-center">
                        <span className="font-bold text-lg">Our Product Range</span>
                        <FiArrowRight className="text-[#D94441]" />
                      </div>
                      <div className="p-6 grid grid-cols-2 gap-4">
                        {link.dropdown.map((item, idx) => (
                          <a 
                            key={idx} 
                            href="#" 
                            className="group/item flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-all duration-200"
                          >
                            <div className="w-10 h-10 bg-[#283890]/10 rounded-lg flex items-center justify-center text-[#283890] group-hover/item:bg-[#283890] group-hover/item:text-white transition-colors">
                              <FaIndustry size={18} />
                            </div>
                            <div>
                              <div className="font-bold text-[#393939] group-hover/item:text-[#283890] transition-colors">
                                {item.name}
                              </div>
                              <div className="text-xs text-[#8E8E8E]">{item.desc}</div>
                            </div>
                          </a>
                        ))}
                      </div>
                      <div className="bg-gray-50 px-6 py-3 text-center border-t border-gray-100">
                        <a href="#" className="text-sm text-[#D94441] font-semibold hover:underline flex items-center justify-center gap-2">
                          View All Products <FiArrowRight size={14} />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <a 
                href="tel:+919370855800" 
                className="flex items-center gap-2 text-[#283890] font-bold hover:text-[#D94441] transition-colors"
              >
                <div className="w-10 h-10 rounded-full border-2 border-[#283890]/20 flex items-center justify-center hover:border-[#D94441] transition-colors">
                  <FiPhone size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-[#8E8E8E] uppercase">Call Us</span>
                  <span className="text-sm leading-none">93708 55800</span>
                </div>
              </a>
              
              <button className="bg-[#D94441] hover:bg-[#b91c1c] text-white px-6 py-3 rounded-full font-bold transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#D94441]/30 transform hover:-translate-y-0.5 flex items-center gap-2 text-sm uppercase tracking-wider">
                Get Quote
                <FiArrowRight size={16} />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden text-[#283890] p-2 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setIsOpen(false)} />
      
      {/* Mobile Menu */}
      <div className={`lg:hidden fixed top-0 right-0 h-full w-[300px] bg-white z-50 shadow-2xl transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Mobile Header */}
          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-[#283890] to-[#283890]/95">
            <span className="text-white font-bold text-lg">Menu</span>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-[#D94441] transition-colors"
            >
              <FiX size={24} />
            </button>
          </div>

          {/* Mobile Links */}
          <div className="flex-1 overflow-y-auto py-4">
            {navLinks.map((link, idx) => (
              <div key={link.name} className="border-b border-gray-50 last:border-0">
                <a 
                  href={link.href}
                  className="flex items-center justify-between px-6 py-4 text-[#393939] font-semibold hover:text-[#283890] hover:bg-gray-50 transition-colors"
                  onClick={() => !link.dropdown && setIsOpen(false)}
                >
                  {link.name}
                  {link.dropdown && <FiChevronDown size={16} className="text-[#8E8E8E]" />}
                </a>
                
                {link.dropdown && (
                  <div className="bg-gray-50 px-6 py-2 space-y-2">
                    {link.dropdown.map((item, i) => (
                      <a 
                        key={i} 
                        href="#" 
                        className="block py-2 pl-4 text-sm text-[#666666] hover:text-[#D94441] border-l-2 border-[#283890]/20 hover:border-[#D94441] transition-all"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Footer */}
          <div className="p-6 bg-[#283890] text-white space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <FiPhone className="text-[#D94441]" />
              </div>
              <div>
                <p className="text-xs text-white/70">Call Us Now</p>
                <p className="font-bold">+91 93708 55800</p>
              </div>
            </div>
            
            <button className="w-full bg-[#D94441] hover:bg-[#b91c1c] text-white py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2">
              Get Quote <FiArrowRight />
            </button>
            
            <div className="flex items-center justify-center gap-2 pt-2 border-t border-white/10">
              <FaAward className="text-[#256B5E]" />
              <span className="text-xs uppercase tracking-wider">Made in India</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;