import React, { useState } from 'react';
import { 
  FiAward, FiSettings, FiTarget, FiUsers, 
  FiCheckCircle, FiPhone, FiMail, FiMapPin, 
  FiShield, FiTrendingUp, FiCpu 
} from "react-icons/fi";
import { GiFactory, GiWaterDrop, GiGearHammer } from "react-icons/gi";
import { MdPrecisionManufacturing, MdEngineering } from "react-icons/md";

/**
 * COLOR SCHEMA MAPPING
 * PrimaryBlue: #283890
 * PrimaryOrange: #D94441
 * PrimaryGreen: #256B5E
 * SoftBlack: #393939
 * DarkGray: #8E8E8E
 * SoftGray: #666666
 */

// 1. Hero Banner Section (UPDATED)
const AboutHero = () => (
  <section className="relative bg-black py-20 md:py-32 overflow-hidden">
    <div className="absolute inset-0 opacity-20">
      <img
        src="/CompanyImage/Product banner.jpg"
        alt="Engineering Background"
        className="w-full h-full object-cover"
      />
    </div>
    <div className="absolute inset-0 bg-black/30"></div> {/* Black Overlay */}
    <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
      <span className="inline-block px-4 py-1.5 rounded-full bg-[#D94441] text-white text-xs font-bold uppercase tracking-widest mb-6">
        Established Excellence
      </span>
      <h1 className="text-2xl md:text-4xl font-semibold text-white mb-6">
        Engineering the Future of <br />
        <span className="text-white/80">Fluid Dynamics</span>
      </h1>
      <p className="text-white/80 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
        JK Technology is a leader in high-performance industrial pumping solutions,
        delivering "Made in India" excellence to the global process industry.
      </p>
    </div>
  </section>
);

// 2. Mission & Identity Section (Unchanged, already meets criteria)
const IdentitySection = () => (
  <section className="py-16 md:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <h2 className="text-[#283890] text-sm font-bold tracking-[0.2em] uppercase mb-4">Our Identity</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[#393939] mb-6 leading-tight">
            Driving Industrial Growth Through Indigenous Innovation
          </h3>
          <div className="space-y-6 text-[#666666] leading-relaxed">
            <p>
              Located in Sangli, Maharashtra, JK Technology has emerged as a trusted name for 
              <strong> End Suction, Solid Handling, and Split Case pumps</strong>. We don't just 
              manufacture hardware; we engineer reliability.
            </p>
            <p>
              Our pumps are designed to close tolerances with rigid, heavy-duty construction 
              to ensure high efficiency and low vibration. Every component is dynamically 
              balanced to provide long service life in the most demanding environments.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-6">
            <div className="border-l-4 border-[#256B5E] pl-4">
              <div className="text-2xl font-bold text-[#393939]">750+ m³/hr</div>
              <div className="text-xs text-[#8E8E8E] uppercase tracking-wider">Flow Capacities</div>
            </div>
            <div className="border-l-4 border-[#D94441] pl-4">
              <div className="text-2xl font-bold text-[#393939]">150 Meters</div>
              <div className="text-xs text-[#8E8E8E] uppercase tracking-wider">Delivery Head</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="/CompanyImage/About us.jpg" 
              alt="Manufacturing" 
              className="w-full h-full object-cover"
            />
          </div>
          {/* <div className="absolute -bottom-6 -right-6 bg-[#256B5E] p-8 rounded-2xl hidden md:block text-white shadow-xl">
            <GiFactory className="text-4xl mb-3" />
            <div className="font-bold text-xl uppercase tracking-tighter">Made In India</div>
            <div className="text-white/70 text-sm">Global Quality Standards</div>
          </div> */}
        </div>
      </div>
    </div>
  </section>
);

// 3. Core Values Grid (Unchanged, already good)
const ValuesSection = () => {
  const values = [
    { icon: <MdPrecisionManufacturing />, title: "Precision Engineering", desc: "Close tolerance machining and dynamically balanced impellers for peak efficiency.", color: "bg-[#283890]" },
    { icon: <FiShield />, title: "Built to Last", desc: "Heavy-duty bearing housings and modular construction for long-term industrial service.", color: "bg-[#D94441]" },
    { icon: <FiTrendingUp />, title: "Performance Range", desc: "Operating ranges from -10°C to 350°C, handling everything from water to chemicals.", color: "bg-[#256B5E]" }
  ];

  return (
    <section className="py-16 bg-[#f8f9fb]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-[#393939] text-3xl font-bold">Why Industry Leaders Trust Us</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-transparent hover:border-[#8E8E8E]/20 hover:shadow-lg transition-all transform hover:-translate-y-1">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white text-2xl mb-6 ${v.color}`}>
                {v.icon}
              </div>
              <h4 className="text-xl font-bold text-[#393939] mb-4">{v.title}</h4>
              <p className="text-[#666666] text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 4. Engineering & Services Section (UPDATED & MORE ATTRACTIVE)
const ServicesOverview = () => {
  const services = [
    {
      icon: <FiSettings />,
      title: "Pump Spare Parts",
      description: "Comprehensive range of genuine spares to minimize downtime and ensure longevity.",
      features: ["Impellers & Casings", "Shafts & Sleeves", "Bearings & Seals", "Wear Rings"],
      color: "text-[#283890]"
    },
    {
      icon: <MdEngineering />,
      title: "Corrocoat Coating",
      description: "Advanced protective coating to prevent corrosion, erosion, and improve hydraulic efficiency.",
      features: ["Protects Internal Surfaces", "Improves Efficiency", "Extends Service Life", "Reduces Maintenance Costs"],
      color: "text-[#256B5E]"
    },
    {
      icon: <GiGearHammer />,
      title: "Cane Cutting Knives",
      description: "High-strength alloy steel knives and hammers for superior sugar mill cane preparation.",
      features: ["High-Strength Alloy", "Superior Cutting", "Consistent Quality", "Reduced Downtime"],
      color: "text-[#D94441]"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-[0.2em] uppercase text-[#8E8E8E]">Our Expertise</span>
          <h2 className="text-4xl font-bold text-[#393939] mt-4">Comprehensive Support & Engineering</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-[#f8f9fb] p-8 rounded-2xl border border-transparent hover:border-[#8E8E8E]/20 hover:shadow-xl transition-all duration-300">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white mb-6`}>
                <span className={`${service.color} text-4xl`}>{service.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-[#393939] mb-3">{service.title}</h3>
              <p className="text-sm text-[#666666] leading-relaxed mb-6 h-16">{service.description}</p>
              <ul className="space-y-3">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[#393939]">
                    <FiCheckCircle className="text-[#256B5E] flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 5. Strategic Location & Contact Form Section (UPDATED)
const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would send this data to a backend API or a service like Formspree/EmailJS
    // For example:
    // fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })
    //   .then(response => response.json())
    //   .then(data => alert('Message sent successfully!'))
    //   .catch(error => alert('Failed to send message.'));
    console.log("Form Data Submitted:", formData);
    alert(`Thank you, ${formData.name}. Your message has been received!`);
    setFormData({ name: '', email: '', message: '' }); // Reset form
  };

  return (
    <section className="py-16 md:py-24 bg-[#f2f4f7]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-200/50">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side: Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-[#393939] mb-4">Get In Touch</h2>
              <p className="text-[#666666] mb-8 leading-relaxed">
                Our team is ready to provide expert guidance for your industrial needs. Reach out to us for quotes, technical specifications, or consultation.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0 w-10 h-10 rounded-full bg-[#283890]/10 flex items-center justify-center text-[#283890]"><FiMapPin /></div>
                  <div>
                    <h4 className="font-bold text-[#393939]">Registered Office</h4>
                    <p className="text-sm text-[#666666]">249/2, Mahaveer Nagar, Vakhar Bhag, Juna Budhgaon Road, Sangli - 416416 Maharashtra</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#283890]/10 flex items-center justify-center text-[#283890]"><FiPhone /></div>
                  <div>
                    <h4 className="font-bold text-[#393939]">Phone</h4>
                    <p className="text-sm text-[#666666]">+91 93708 55800</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#283890]/10 flex items-center justify-center text-[#283890]"><FiMail /></div>
                  <div>
                    <h4 className="font-bold text-[#393939]">Email</h4>
                    <p className="text-sm text-[#666666]">info.jktechnology@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Right Side: Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-[#393939] mb-2 block">Full Name</label>
                  <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="w-full p-3 bg-gray-100 rounded-lg border border-transparent focus:outline-none focus:ring-2 focus:ring-[#283890] transition" />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium text-[#393939] mb-2 block">Email Address</label>
                  <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="w-full p-3 bg-gray-100 rounded-lg border border-transparent focus:outline-none focus:ring-2 focus:ring-[#283890] transition" />
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-medium text-[#393939] mb-2 block">Your Message</label>
                  <textarea name="message" id="message" rows="4" required value={formData.message} onChange={handleChange} className="w-full p-3 bg-gray-100 rounded-lg border border-transparent focus:outline-none focus:ring-2 focus:ring-[#283890] transition"></textarea>
                </div>
                <button type="submit" className="w-full py-3 px-6 bg-[#283890] text-white font-bold rounded-lg shadow-md hover:bg-[#D94441] transition-all duration-300 transform hover:scale-105">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


// 6. Call to Action (Unchanged)
const FinalCTA = () => (
  <section className="py-20 bg-[#283890] relative overflow-hidden">
    <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
      <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
        Ready to optimize your industrial fluid flow?
      </h2>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <button className="bg-[#D94441] text-white px-10 py-4 rounded-full font-bold shadow-lg hover:scale-105 transition-transform">
          Request a Quote
        </button>
        <button className="bg-white text-[#283890] px-10 py-4 rounded-full font-bold shadow-lg hover:bg-gray-100 transition-colors">
          Download Catalog
        </button>
      </div>
    </div>
    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32" />
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/5 rounded-full -ml-48 -mb-48" />
  </section>
);

// Main Page Component
const AboutUsPage = () => {
  return (
    <main className="bg-white font-sans text-[#393939]">
      <AboutHero />
      <IdentitySection />
      <ValuesSection />
      <ServicesOverview />
      <ContactSection />
      <FinalCTA />
    </main>
  );
};

export default AboutUsPage;