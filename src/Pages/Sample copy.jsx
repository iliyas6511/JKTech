import React from 'react'

const Homepage = () => {
  return (
    <>
      
    </>
  )
}

export default Homepage


const ProductsSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);

  const products = [
    {
      id: 1,
      name: "End Suction Process Pump",
      model: "JKD Series",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&auto=format&fit=crop&q=80",
      flow: "Up to 750 m³/hr",
      head: "Up to 150 meters",
      description:
        "Heavy-duty single-stage horizontal pump designed for chemical and industrial liquid handling. Engineered with dynamically balanced impellers and rigid construction, ensuring high efficiency, low vibration, and reliable long-term performance in demanding process environments.",
      applications: ["Chemical Industries", "Cooling Water", "Water Treatment", "Sugar & Paper Mills"]
    },
    {
      id: 2,
      name: "Solid Handling Pump",
      model: "JKS Series",
      image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800&auto=format&fit=crop&q=80",
      flow: "Up to 800 m³/hr",
      head: "Up to 90 meters",
      description:
        "Horizontal non-clog pump built for sewage, sludge, and fibrous materials. Its free-flow impeller design allows smooth passage of solids, minimizing blockages while delivering consistent and efficient transfer in wastewater and industrial applications.",
      applications: ["Sewage & Wastewater", "Sludge Transfer", "Sugar Factory Waste", "Bagasse Handling"]
    },
    {
      id: 3,
      name: "Split Case Pump",
      model: "JKU Series",
      image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&auto=format&fit=crop&q=80",
      flow: "Up to 6000 m³/hr",
      head: "Up to 30 meters",
      description:
        "Axially split casing pump engineered for high-volume water transfer. Top casing access allows easy maintenance without disturbing pipeline alignment, making it ideal for irrigation, firefighting, and cooling circulation systems.",
      applications: ["Water Supply", "Irrigation", "Firefighting", "Cooling Circulation"]
    },
    {
      id: 4,
      name: "Mixed Flow Pump",
      model: "JKMF Series",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&auto=format&fit=crop&q=80",
      flow: "Up to 6000 m³/hr",
      head: "Up to 30 meters",
      description:
        "Single-stage mixed flow pump designed for high discharge capacity at moderate heads. Foot-mounted construction and oil-lubricated bearings ensure smooth operation, making it suitable for drainage, irrigation, and storm water management.",
      applications: ["Drainage & Dewatering", "Agricultural Water", "Storm Water", "HVAC Systems"]
    },
    {
      id: 5,
      name: "Self Priming Pump",
      model: "JK-SP Series",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&auto=format&fit=crop&q=80",
      flow: "High capacity",
      head: "Variable",
      description:
        "Reliable self-priming pump built for quick start-up and uninterrupted operation. Designed for industrial liquid transfer and emergency drainage, offering easy maintenance and consistent suction performance even under challenging conditions.",
      applications: ["Industrial Transfer", "Emergency Drainage", "Mobile Units", "Process Applications"]
    },
    {
      id: 6,
      name: "Vacuum Pump",
      model: "JK-VP Series",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&auto=format&fit=crop&q=80",
      flow: "Specialized",
      head: "Vacuum service",
      description:
        "Industrial-grade vacuum pump engineered for evaporation systems and process industries. Designed for stable vacuum performance, energy efficiency, and long operational life in chemical and sugar industry applications.",
      applications: ["Sugar Industry", "Chemical Processing", "Evaporation Systems", "Industrial Vacuum"]
    }
  ];

  // Handle scroll to update active dot
  const handleScroll = () => {
    if (sliderRef.current) {
      const scrollLeft = sliderRef.current.scrollLeft;
      const cardWidth = sliderRef.current.offsetWidth;
      const newIndex = Math.round(scrollLeft / cardWidth);
      setActiveSlide(newIndex);
    }
  };

  // Click on dot to scroll to that slide
  const scrollToSlide = (index) => {
    if (sliderRef.current) {
      const cardWidth = sliderRef.current.offsetWidth;
      sliderRef.current.scrollTo({
        left: index * cardWidth,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const slider = sliderRef.current;
    if (slider) {
      slider.addEventListener('scroll', handleScroll);
      return () => slider.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-[#f8f9fb] to-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#256B5E]/10 text-[#256B5E] px-5 py-2 text-sm font-semibold tracking-wider uppercase">
            <GiWaterDrop />
            Our Product Range
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-[#1e1e1e] leading-tight">
            Complete Pumping Solutions
          </h2>

          <p className="mt-5 text-base text-[#666666]">
            Engineered for performance, reliability, and long-term operational stability across industrial sectors.
          </p>
        </div>

        {/* Products Layout */}
        <div className="relative">

          {/* Mobile / Tablet Slider */}
          <div className="md:hidden">
            {/* Slider Container */}
            <div 
              ref={sliderRef}
              className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {products.map((product, index) => (
                <article
                  key={product.id}
                  className="w-full flex-shrink-0 snap-center px-2"
                >
                  <div className="rounded-3xl py-2 bg-white border border-gray-100 shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden">
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <span className="absolute top-4 left-4 bg-[#283890] text-white text-xs font-semibold px-4 py-1.5 rounded-full shadow-lg">
                        {product.model}
                      </span>
                    </div>

                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-[#1e1e1e]">
                        {product.name}
                      </h3>

                      <div className="mt-3 flex gap-4 text-sm text-[#666]">
                        <span className="flex items-center gap-1">
                          <GiWaterDrop className="text-[#256B5E]" />
                          {product.flow}
                        </span>
                        <span className="flex items-center gap-1">
                          <FiArrowRight className="text-[#D94441]" />
                          {product.head}
                        </span>
                      </div>

                      <div className="my-5 border-t border-gray-100" />

                      <p className="text-sm text-[#555] leading-relaxed line-clamp-4">
                        {product.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {product.applications.slice(0, 3).map((app, i) => (
                          <span
                            key={i}
                            className="text-xs bg-[#f2f4f7] text-[#444] px-3 py-1 rounded-full"
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Bullet Indicators */}
            <div className="flex justify-center items-center gap-2 mt-6">
              {products.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    activeSlide === index
                      ? 'w-8 h-2.5 bg-[#283890]'
                      : 'w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.id}
                className="group rounded-3xl bg-white border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute top-4 left-4 bg-[#283890] text-white text-xs font-semibold px-4 py-1.5 rounded-full shadow-lg">
                    {product.model}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#1e1e1e]">
                    {product.name}
                  </h3>

                  <div className="mt-3 flex gap-4 text-sm text-[#666]">
                    <span className="flex items-center gap-1">
                      <GiWaterDrop className="text-[#256B5E]" />
                      {product.flow}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiArrowRight className="text-[#D94441]" />
                      {product.head}
                    </span>
                  </div>

                  <div className="my-5 border-t border-gray-100" />

                  <p className="text-sm text-[#555] leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {product.applications.slice(0, 3).map((app, i) => (
                      <span
                        key={i}
                        className="text-xs bg-[#f2f4f7] text-[#444] px-3 py-1 rounded-full"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* View All */}
        <div className="mt-16 flex justify-center">
          <button className="rounded-full bg-[#283890] text-white px-10 py-4 font-semibold shadow-xl hover:bg-[#D94441] transition duration-300">
            View All Products
          </button>
        </div>

      </div>
    </section>
  );
};