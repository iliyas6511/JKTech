import React from 'react';
import { 
  FiPhone, 
  FiMail, 
  FiMapPin, 
  FiClock, 
  FiSend, 
  FiMessageSquare,
  FiGlobe,
  FiArrowRight,
  FiCheckCircle,
  FiHeadphones
} from "react-icons/fi";
import { MdOutlineSupport } from "react-icons/md";
import { HiOutlineSparkles } from "react-icons/hi";

// --- Section 1: Premium Hero with Overlay ---
const ContactHero = () => {
  return (
    <section className="relative min-h-[500px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/CompanyImage/contact Us banner.png')`
        }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primaryOrange/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primarygreen/15 rounded-full blur-3xl" />
      
      {/* Floating Geometric Shapes */}
      <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-primaryOrange rotate-45 animate-pulse" />
      <div className="absolute bottom-1/3 left-1/5 w-6 h-6 border-2 border-white/30 rotate-12" />
      <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-primarygreen rounded-full animate-bounce" />
      
      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full">
          <HiOutlineSparkles className="text-primaryOrange" />
          <span className="text-xs md:text-sm font-semibold tracking-widest text-white uppercase">
            We're Here To Help
          </span>
        </div>
        
        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-5xl font-semibold text-white mb-6 leading-tight">
          Let's Start a Conversation
         
        </h1>
        
        {/* Subheading */}
        <p className="text-white/80 max-w-2xl mx-auto text-sm md:text-base leading-relaxed mb-10">
          Have questions about our industrial pumping solutions? Need technical support or want to request a custom quote? Our expert team is just a message away.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#contact-form" 
            className="group inline-flex items-center gap-3 bg-primaryOrange hover:bg-white text-white hover:text-PrimaryBlue font-bold py-4 px-8 rounded-2xl transition-all duration-300 shadow-2xl shadow-primaryOrange/30 hover:shadow-white/20"
          >
            <FiSend className="group-hover:translate-x-1 transition-transform" />
            Send a Message
          </a>
          <a 
            href="tel:+919370855800" 
            className="group inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/25 hover:bg-white hover:text-PrimaryBlue text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300"
          >
            <FiPhone className="group-hover:rotate-12 transition-transform" />
            +91 9370855800
          </a>
        </div>
        
        {/* Trust Indicators */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-6 text-white/60 text-sm">
          <div className="flex items-center gap-2">
            <FiCheckCircle className="text-primarygreen" />
            <span>24hr Response Time</span>
          </div>
          <div className="hidden sm:block w-1 h-1 bg-white/40 rounded-full" />
          <div className="flex items-center gap-2">
            <FiCheckCircle className="text-primarygreen" />
            <span>Expert Technical Support</span>
          </div>
          <div className="hidden sm:block w-1 h-1 bg-white/40 rounded-full" />
          <div className="flex items-center gap-2">
            <FiCheckCircle className="text-primarygreen" />
            <span>Pan India Service</span>
          </div>
        </div>
      </div>
      
      
    </section>
  );
};

// --- Section 2: Premium Info Cards ---
const ContactInfoCards = () => {
  const info = [
    {
      icon: <FiPhone className="text-3xl" />,
      title: "Call Us Directly",
      subtitle: "Speak to our experts",
      details: [
        { label: "Sales", value: "+91 9370855800" },
        { label: "Support", value: "+91 7972683567" }
      ],
      color: "text-PrimaryBlue",
      bgGradient: "from-PrimaryBlue/10 to-PrimaryBlue/5",
      borderColor: "border-PrimaryBlue/20",
      hoverBorder: "hover:border-PrimaryBlue",
      iconBg: "bg-PrimaryBlue"
    },
    {
      icon: <FiMail className="text-3xl" />,
      title: "Email Us",
      subtitle: "Get response within 24hrs",
      details: [
        { label: "General", value: "info.jktechnology@gmail.com" },
        { label: "Sales", value: "sales@jkpumpstech.in" }
      ],
      color: "text-primarygreen",
      bgGradient: "from-primarygreen/10 to-primarygreen/5",
      borderColor: "border-primarygreen/20",
      hoverBorder: "hover:border-primarygreen",
      iconBg: "bg-primarygreen"
    },
    {
      icon: <FiMapPin className="text-3xl" />,
      title: "Visit Our Office",
      subtitle: "Meet us in person",
      details: [
        { label: "Address", value: "Mahaveer Nagar, Vakhar Bhag" },
        { label: "City", value: "Sangli, MH - 416416" }
      ],
      color: "text-primaryOrange",
      bgGradient: "from-primaryOrange/10 to-primaryOrange/5",
      borderColor: "border-primaryOrange/20",
      hoverBorder: "hover:border-primaryOrange",
      iconBg: "bg-primaryOrange"
    }
  ];

  return (
    <section className="py-16 md:py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-PrimaryBlue/10 text-PrimaryBlue rounded-full text-sm font-semibold mb-4">
            <FiHeadphones />
            Multiple Ways to Reach Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-softBlack">
            Get in Touch with Our Team
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {info.map((item, idx) => (
            <div 
              key={idx} 
              className={`group relative bg-gradient-to-br ${item.bgGradient} p-8 md:p-10 rounded-3xl border-2 ${item.borderColor} ${item.hoverBorder} transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 overflow-hidden`}
            >
              {/* Decorative Circle */}
              <div className={`absolute -top-10 -right-10 w-40 h-40 ${item.iconBg}/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700`} />
              
              {/* Icon Container */}
              <div className={`relative inline-flex items-center justify-center w-20 h-20 ${item.iconBg} text-white rounded-2xl mb-8 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                {item.icon}
                {/* Ping Effect */}
                <span className={`absolute -top-1 -right-1 w-4 h-4 ${item.iconBg} rounded-full animate-ping opacity-75`} />
                <span className={`absolute -top-1 -right-1 w-4 h-4 ${item.iconBg} rounded-full`} />
              </div>
              
              {/* Content */}
              <h3 className={`text-2xl font-bold ${item.color} mb-2`}>{item.title}</h3>
              <p className="text-softgray text-sm mb-6">{item.subtitle}</p>
              
              {/* Details */}
              <div className="space-y-4">
                {item.details.map((detail, i) => (
                  <div key={i} className="flex flex-col">
                    <span className="text-xs font-semibold text-DarkGray uppercase tracking-wider mb-1">
                      {detail.label}
                    </span>
                    <span className="text-softBlack font-medium text-base">
                      {detail.value}
                    </span>
                  </div>
                ))}
              </div>
              
              {/* Action Link */}
              <div className={`mt-8 pt-6 border-t ${item.borderColor}`}>
                <a 
                  href="#" 
                  className={`inline-flex items-center gap-2 ${item.color} font-semibold text-sm group-hover:gap-4 transition-all duration-300`}
                >
                  Connect Now
                  <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Section 3: Premium Form & Detailed Info ---
const ContactFormSection = () => {
  return (
    <section id="contact-form" className="py-16 md:py-24 bg-gradient-to-b from-white via-PrimaryBlue/5 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Left Side: Premium Form */}
          <div className="lg:w-3/5">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-DarkGray/10 relative overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-primaryOrange/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-PrimaryBlue/10 rounded-full blur-3xl" />
              
              {/* Form Header */}
              <div className="relative mb-10">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-primarygreen/10 text-primarygreen rounded-full text-sm font-semibold mb-4">
                  <FiMessageSquare />
                  Quick Inquiry
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-softBlack mb-4">
                  Send us a Message
                </h2>
                <p className="text-softgray text-base">
                  Fill out the form below and our technical team will get back to you within 24 hours with a personalized solution.
                </p>
              </div>
              
              <form className="relative space-y-8">
                {/* Row 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-bold text-softBlack mb-3 group-focus-within:text-PrimaryBlue transition-colors">
                      Full Name <span className="text-primaryOrange">*</span>
                    </label>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full px-5 py-4 rounded-2xl border-2 border-DarkGray/20 focus:border-PrimaryBlue focus:ring-4 focus:ring-PrimaryBlue/10 outline-none transition-all duration-300 bg-white hover:border-DarkGray/40" 
                      />
                    </div>
                  </div>
                  <div className="group">
                    <label className="block text-sm font-bold text-softBlack mb-3 group-focus-within:text-PrimaryBlue transition-colors">
                      Email Address <span className="text-primaryOrange">*</span>
                    </label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full px-5 py-4 rounded-2xl border-2 border-DarkGray/20 focus:border-PrimaryBlue focus:ring-4 focus:ring-PrimaryBlue/10 outline-none transition-all duration-300 bg-white hover:border-DarkGray/40" 
                    />
                  </div>
                </div>
                
                {/* Row 2 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-bold text-softBlack mb-3">
                      Phone Number <span className="text-primaryOrange">*</span>
                    </label>
                    <input 
                      type="text" 
                      placeholder="+91 00000 00000" 
                      className="w-full px-5 py-4 rounded-2xl border-2 border-DarkGray/20 focus:border-PrimaryBlue focus:ring-4 focus:ring-PrimaryBlue/10 outline-none transition-all duration-300 bg-white hover:border-DarkGray/40" 
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-bold text-softBlack mb-3">
                      Subject
                    </label>
                    <select className="w-full px-5 py-4 rounded-2xl border-2 border-DarkGray/20 focus:border-PrimaryBlue focus:ring-4 focus:ring-PrimaryBlue/10 outline-none transition-all duration-300 bg-white hover:border-DarkGray/40 cursor-pointer">
                      <option value="">Select a topic</option>
                      <option>Product Inquiry</option>
                      <option>Spare Parts Request</option>
                      <option>Technical Support</option>
                      <option>Request a Quote</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                
                {/* Message */}
                <div className="group">
                  <label className="block text-sm font-bold text-softBlack mb-3">
                    Your Message <span className="text-primaryOrange">*</span>
                  </label>
                  <textarea 
                    rows="5" 
                    placeholder="Tell us about your requirements, project details, or any questions you have..."
                    className="w-full px-5 py-4 rounded-2xl border-2 border-DarkGray/20 focus:border-PrimaryBlue focus:ring-4 focus:ring-PrimaryBlue/10 outline-none transition-all duration-300 bg-white hover:border-DarkGray/40 resize-none"
                  ></textarea>
                </div>
                
                {/* Submit Button */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <button 
                    type="submit" 
                    className="group relative inline-flex items-center gap-3 bg-PrimaryBlue hover:bg-primaryOrange text-white font-bold py-5 px-10 rounded-2xl transition-all duration-500 shadow-xl shadow-PrimaryBlue/30 hover:shadow-primaryOrange/30 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      Send Message
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primaryOrange to-PrimaryBlue opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </button>
                  <p className="text-sm text-DarkGray">
                    <FiCheckCircle className="inline mr-1 text-primarygreen" />
                    We respect your privacy
                  </p>
                </div>
              </form>
            </div>
          </div>

          {/* Right Side: Premium Office Info */}
          <div className="lg:w-2/5 space-y-8">
            {/* Main Info Card */}
            <div className="bg-gradient-to-br from-PrimaryBlue via-PrimaryBlue to-softBlack p-8 md:p-10 rounded-3xl text-white relative overflow-hidden shadow-2xl">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primaryOrange/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-primarygreen/15 rounded-full blur-3xl" />
              <div className="absolute top-10 right-10 opacity-5">
                <FiGlobe size={200} />
              </div>
              
              {/* Badge */}
              <div className="relative inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-8">
                <span className="w-2 h-2 bg-primarygreen rounded-full animate-pulse" />
                <span className="text-xs font-semibold tracking-wider uppercase">Office Open</span>
              </div>
              
              <h3 className="relative text-2xl md:text-3xl font-bold mb-10">Registered Office</h3>
              
              <div className="relative space-y-8">
                {/* Address */}
                <div className="flex items-start gap-5 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-primaryOrange rounded-xl flex items-center justify-center group-hover:bg-primaryOrange transition-colors duration-300">
                    <FiMapPin className="text-white text-xl transition-colors" />
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">Our Location</p>
                    <p className="text-white/70 leading-relaxed text-sm">
                      249/2, Mahaveer Nagar, Vakhar Bhag,<br />
                      Juna Budhgaon Road, Sangli - 416416<br />
                      Maharashtra, India
                    </p>
                  </div>
                </div>
                
                {/* Hours */}
                <div className="flex items-start gap-5 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-primarygreen rounded-xl flex items-center justify-center group-hover:bg-primarygreen transition-colors duration-300">
                    <FiClock className="text-white text-xl transition-colors" />
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">Working Hours</p>
                    <p className="text-white/70 text-sm">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                    <p className="text-white/50 text-sm">Sunday: Closed</p>
                  </div>
                </div>
                
                {/* Website */}
                <div className="pt-8 border-t border-white/10">
                  <p className="text-xs uppercase tracking-widest text-white/40 mb-3">Official Website</p>
                  <a 
                    href="https://www.jkpumpstech.in" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-lg font-semibold text-white hover:text-primaryOrange transition-colors group"
                  >
                    <FiGlobe />
                    www.jkpumpstech.in
                    <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
                  </a>
                </div>
              </div>
            </div>

            {/* Support Card */}
            <div className="bg-gradient-to-br from-primarygreen/10 to-primarygreen/5 p-8 rounded-3xl border-2 border-primarygreen/20 hover:border-primarygreen/40 transition-colors relative overflow-hidden group">
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primarygreen/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
              
              <div className="relative flex items-center gap-4 mb-5">
                <div className="w-14 h-14 bg-primarygreen text-white rounded-2xl flex items-center justify-center shadow-lg">
                  <MdOutlineSupport size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-softBlack">Technical Support</h4>
                  <p className="text-sm text-primarygreen">Available 24/7</p>
                </div>
              </div>
              
              <p className="relative text-softgray leading-relaxed mb-6">
                Need help with pump selection, performance curves, or troubleshooting? Our experienced engineering team is available for virtual consultations.
              </p>
              
              <a 
                href="tel:+919370855800" 
                className="relative inline-flex items-center gap-2 text-primarygreen font-semibold hover:gap-4 transition-all"
              >
                <FiPhone />
                Schedule a Call
                <FiArrowRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Section 4: Premium Map Section ---
const LocationMap = () => {
  return (
    <section className="relative bg-softBlack py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 text-white rounded-full text-sm font-semibold mb-4">
            <FiMapPin className="text-primaryOrange" />
            Our Location
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Find Us on the Map
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Visit our facility in Sangli, Maharashtra. We're easily accessible and ready to welcome you.
          </p>
        </div>
        
        {/* Map Container */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 group">
          {/* Google Maps iFrame - Replace with actual coordinates */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.5789012345678!2d74.5833!3d16.8544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDUxJzE1LjgiTiA3NMKwMzUnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
            width="100%"
            height="500"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className=" transition-all duration-700"
            title="JK Technology Location"
          ></iframe>
          
          {/* Overlay Card */}
          <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-96 bg-white p-6 rounded-2xl shadow-2xl border border-DarkGray/10">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-14 h-14 bg-primaryOrange rounded-2xl flex items-center justify-center shadow-lg">
                <FiMapPin className="text-white text-2xl" />
              </div>
              <div>
                <h3 className="font-bold text-softBlack text-lg mb-1">JK Technology</h3>
                <p className="text-softgray text-sm leading-relaxed">
                  249/2, Mahaveer Nagar, Vakhar Bhag,<br />
                  Sangli - 416416, Maharashtra
                </p>
                <a 
                  href="https://maps.google.com/?q=16.8544,74.5833"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-3 text-PrimaryBlue font-semibold text-sm hover:text-primaryOrange transition-colors"
                >
                  Get Directions
                  <FiArrowRight />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Quick Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 p-6 bg-white/5 rounded-2xl border border-white/10">
            <FiPhone className="text-primaryOrange text-2xl" />
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider">Phone</p>
              <p className="text-white font-semibold">+91 9370855800</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-6 bg-white/5 rounded-2xl border border-white/10">
            <FiMail className="text-primarygreen text-2xl" />
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider">Email</p>
              <p className="text-white font-semibold">info.jktechnology@gmail.com</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-6 bg-white/5 rounded-2xl border border-white/10">
            <FiClock className="text-PrimaryBlue text-2xl" />
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider">Hours</p>
              <p className="text-white font-semibold">Mon-Sat: 9AM - 6PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Main Page Wrapper ---
const ContactUsPage = () => {
  return (
    <main className="bg-white min-h-screen">
      <ContactHero />
      <ContactInfoCards />
      <ContactFormSection />
      <LocationMap />
    </main>
  );
};

export default ContactUsPage;