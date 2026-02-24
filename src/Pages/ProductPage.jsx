// src/pages/ProductPage.jsx
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FiArrowRight,
  FiX,
  FiTool,
  FiCheckCircle,
  FiShield,
  FiArrowLeft,
} from "react-icons/fi";
import { GiWaterDrop, GiGearHammer } from "react-icons/gi";

// =============== UTILITIES ===============
const truncateText = (text, words = 30) => {
  const arr = text.trim().split(/\s+/);
  if (arr.length <= words) return text;
  return arr.slice(0, words).join(" ") + "...";
};

// =============== HERO SECTION ===============
const ProductHeroSection = () => (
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

// =============== PRODUCTS SECTION ===============


const ProductsSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);

  const [openProduct, setOpenProduct] = useState(null); // for description popup

  // Data from PDF pages 2–3
  const products = [
    {
      id: 1,
      name: "End Suction Process Pump",
      model: "JKD Series",
      image:
        "/CompanyImage/Products/JKD.png",
      flow: "Up to 750 m³/hr",
      head: "Up to 150 meters",
      description:
        "Single-stage, horizontal end-suction process pump designed for handling various chemical and industrial liquids. Manufactured to close tolerances with rigid, heavy-duty construction for stable operation. Back pull‑out design (where applicable) simplifies maintenance, while dynamically balanced impellers ensure high efficiency, low vibration, and reliable long-term service in demanding process environments.",
      applications: [
        "Chemical & process industries",
        "Cooling water & HVAC",
        "Water supply & treatment",
        "Sugar, paper & fertilizer units",
        "Distilleries & general industrial liquids",
      ],
      keyFeatures: [
        "High efficiency & low vibration",
        "Easy maintenance with replaceable wearing parts",
        "Gland packing or mechanical seal options",
        "Heavy-duty bearing housing for long life",
      ],
      temperature: "-50 to 350 °C",
      materials: "CI / Bronze / SS",
      type: "Single-stage, end-suction process pump",
    },
    {
      id: 2,
      name: "Solid Handling Pump",
      model: "JKS Series",
      image:
        "/CompanyImage/Products/JKS.png",
      flow: "Up to 800 m³/hr",
      head: "Up to 90 meters",
      description:
        "Horizontal non-clog pump engineered for reliable transfer of sewage, waste water, sludge, paper pulp, and fibrous or viscous materials. Features a free-flow, dynamically balanced solid-handling impeller and a modular layout with back pull‑out access. Gland packing or mechanical seal options allow the pump to be configured to service conditions while maintaining easy maintenance and reduced downtime.",
      applications: [
        "Sugar factory waste",
        "Sewage & waste water",
        "Sludge & paper pulp",
        "Viscous & fibrous liquids",
        "Contaminated process liquids",
        "Bagasse, strained & unstrained juice",
        "Power material slurries",
      ],
      keyFeatures: [
        "Gland packed / mechanical seal",
        "Handles solids up to 105 mm",
        "Available for 50 Hz / 60 Hz",
        "Unified drive-end & standardized parts",
      ],
      temperature: "10 to 140 °C",
      materials: "CI / Bronze / SS",
      type: "Single-stage, single suction, horizontal non-clog pump",
    },
    {
      id: 3,
      name: "Split Case Pump",
      model: "JKU Series",
      image:
        "/CompanyImage/Products/JKU.png",
      flow: "Up to 6000 m³/hr",
      head: "Up to 30 meters",
      description:
        "Horizontal axially split casing pump with suction and discharge nozzles on the lower half of the casing, allowing the top cover to be opened without disturbing piping. This design ensures quick inspection of the rotating assembly, easy maintenance, and long-term alignment. JKU pumps are ideal for high-volume water transfer, circulation duties, and installations where reliable service and fast accessibility are essential.",
      applications: [
        "Water supply schemes",
        "Irrigation",
        "Firefighting installations",
        "Paper, sugar & process industries",
        "Air-conditioning & cooling water circulation",
      ],
      keyFeatures: [
        "Axially split casing construction",
        "Gland packed or mechanical seal arrangement",
        "Available for both 50 Hz & 60 Hz",
        "Easy inspection without disturbing piping",
      ],
      temperature: "5 to 140 °C",
      materials: "Engineered alloys as per service",
      type: "Horizontal axially split case pump",
    },
    {
      id: 4,
      name: "Mixed Flow Pump",
      model: "JKMF Series",
      image:
        "/CompanyImage/Products/JKMF.png",
      flow: "Up to 6000 m³/hr",
      head: "Up to 30 meters",
      description:
        "Single-stage, horizontal mixed-flow pump designed for high discharge capacity at moderate heads. Foot-mounted construction with oil‑lubricated bearings ensures smooth and reliable operation. The mixed-flow impeller provides large flow rates, making JKMF pumps well suited for drainage, dewatering, irrigation, agricultural water supply, storm water handling, and HVAC cooling water circulation duties.",
      applications: [
        "Air-conditioning & cooling water circulation",
        "Drainage & dewatering",
        "Irrigation & agricultural water",
        "Storm water handling",
      ],
      keyFeatures: [
        "High-capacity mixed flow design",
        "Gland packed / mechanical seal options",
        "Available in 50 Hz / 60 Hz",
        "Foot-mounted with oil-lubricated bearings",
      ],
      temperature: "5 to 140 °C",
      materials: "Engineered alloys as per service",
      type: "Single-stage horizontal mixed-flow pump",
    },
    {
      id: 5,
      name: "Self Priming Pump",
      model: "JKSP Series",
      image:
        "/CompanyImage/Products/SLF.png",
      flow: "Up to 400 m³/hr",
      head: "Up to 80 meters",
      description:
        "Horizontal self-priming centrifugal pump capable of evacuating air from the suction line and starting pumping operations without external priming assistance. The robust design incorporates a recirculation chamber that retains sufficient liquid to re-prime automatically after initial filling. Ideal for applications where suction lift is required or where the pump may run dry intermittently, these pumps deliver reliable performance with minimal operator intervention.",
      applications: [
        "Water supply & boosting",
        "Irrigation & agriculture",
        "Firefighting systems",
        "Construction site dewatering",
        "Industrial water transfer",
        "Marine & shipboard services",
      ],
      keyFeatures: [
        "Automatic re-priming capability",
        "Handles suction lifts up to 8 meters",
        "Robust construction for dry-run tolerance",
        "Gland packing or mechanical seal options",
        "Easy maintenance with back pull-out design",
      ],
      temperature: "-10 to 120 °C",
      materials: "CI / Bronze / SS / Duplex SS",
      type: "Horizontal self-priming centrifugal pump",
    },
    {
      id: 6,
      name: "Vacuum Pump",
      model: "JKVP Series",
      image:
        "/CompanyImage/Products/Vaccum-Pump.png",
      flow: "Up to 500 m³/hr",
      head: "Up to 50 meters",
      description:
        "Liquid ring vacuum pump designed to handle air, gases, and vapors with high reliability. The liquid ring formed by the sealant liquid (usually water) creates a positive seal, allowing efficient compression and evacuation. These pumps are particularly suited for applications involving wet or saturated gases, where conventional vacuum pumps may struggle. The isothermal compression process and absence of metal-to-metal contact ensure smooth, low-maintenance operation.",
      applications: [
        "Vacuum filtration & drying",
        "Evaporator & condenser air removal",
        "Priming of large centrifugal pumps",
        "Paper mill vacuum systems",
        "Chemical process vacuum",
        "Food processing & packaging",
        "Distillation & degassing",
      ],
      keyFeatures: [
        "Liquid ring sealing for isothermal compression",
        "Handles wet & corrosive gases",
        "No metal-to-metal contact",
        "Low noise & vibration operation",
        "Single or two-stage configurations",
      ],
      temperature: "5 to 80 °C",
      materials: "CI / SS / Bronze / Special alloys",
      type: "Liquid ring vacuum pump",
    },
    {
      id: 7,
      name: "Magma/Massecuite Pump",
      model: "JKMM Series",
      image:
        "/CompanyImage/Products/Magma-pump.png",
      flow: "Up to 350 m³/hr",
      head: "Up to 60 meters",
      description:
        "Heavy-duty horizontal centrifugal pump specifically engineered for handling highly viscous massecuite, magma, and crystalline sugar slurries in sugar manufacturing plants. The open or semi-open impeller design with large clearances prevents clogging and ensures smooth transfer of thick, abrasive materials. Robust construction with wear-resistant materials and specialized shaft sealing arrangements provide reliable operation in demanding sugar mill environments.",
      applications: [
        "Massecuite transfer (A, B, C grades)",
        "Magma pumping",
        "Seed slurry handling",
        "Molasses transfer",
        "Sugar crystallizer discharge",
        "Vacuum pan feed & discharge",
      ],
      keyFeatures: [
        "Open/semi-open impeller for high viscosity",
        "Handles up to 15,000 cP viscosity",
        "Wear-resistant construction",
        "Heavy-duty shaft & bearings",
        "Mechanical seal or stuffing box options",
        "Jacketed casing option for temperature control",
      ],
      temperature: "40 to 100 °C",
      materials: "CI / Hardened alloys / SS",
      type: "Heavy-duty horizontal centrifugal pump for viscous media",
    },
    {
      id: 8,
      name: "Screw Pump",
      model: "JKSC Series",
      image:
        "/CompanyImage/Products/Screw-pump.png",
      flow: "Up to 500 m³/hr",
      head: "Up to 200 meters",
      description:
        "Positive displacement twin or triple screw pump designed for continuous, non-pulsating flow of viscous liquids, oils, and lubricants. The meshing screws create sealed cavities that transport fluid axially from suction to discharge with minimal turbulence. Low internal velocities preserve product integrity and reduce wear, making screw pumps ideal for handling lubricating oils, fuel oils, hydraulic fluids, and other shear-sensitive or viscous media in marine, industrial, and process applications.",
      applications: [
        "Fuel oil & diesel transfer",
        "Lubricating oil circulation",
        "Hydraulic power units",
        "Marine cargo & bilge handling",
        "Bitumen & asphalt pumping",
        "Viscous chemical transfer",
        "Polymer & adhesive handling",
      ],
      keyFeatures: [
        "Non-pulsating smooth flow",
        "Self-priming capability",
        "Handles viscosities up to 100,000 cSt",
        "Low shear, gentle product handling",
        "Reversible rotation for bidirectional flow",
        "Low noise & vibration operation",
      ],
      temperature: "-20 to 300 °C",
      materials: "CI / Carbon Steel / SS / Hardened alloys",
      type: "Positive displacement twin/triple screw pump",
    },
  ];

  const handleScroll = () => {
    if (sliderRef.current) {
      const scrollLeft = sliderRef.current.scrollLeft;
      const cardWidth = sliderRef.current.offsetWidth;
      const newIndex = Math.round(scrollLeft / cardWidth);
      setActiveSlide(newIndex);
    }
  };

  const scrollToSlide = (index) => {
    if (sliderRef.current) {
      const cardWidth = sliderRef.current.offsetWidth;
      sliderRef.current.scrollTo({
        left: index * cardWidth,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const slider = sliderRef.current;
    if (slider) {
      slider.addEventListener("scroll", handleScroll);
      return () => slider.removeEventListener("scroll", handleScroll);
    }
  }, []);

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setOpenProduct(null);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (openProduct) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [openProduct]);

  return (
    <section id="products" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-primaryGreen/10 text-primaryGreen px-5 py-2 text-xs md:text-sm font-semibold tracking-wider uppercase">
            <GiWaterDrop />
            Our Pump Range
          </span>

          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-softBlack">
            Process, Solid Handling & Mixed Flow Pumps
          </h2>

          <p className="mt-4 text-sm md:text-base text-softGray leading-relaxed">
            Engineered for chemical, process, sugar, paper, water treatment and
            utility services with high efficiency, low vibration and simplified
            maintenance access.
          </p>
        </div>

        {/* Layout */}
        <div className="relative">
          {/* Mobile / Tablet Slider */}
          <div className="md:hidden">
            <div
              ref={sliderRef}
              className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {products.map((product) => (
                <article
                  key={product.id}
                  className="w-full flex-shrink-0 snap-center px-1.5"
                >
                  <div className="rounded-3xl bg-white border border-gray-200 shadow-[0_16px_45px_rgba(0,0,0,0.08)] overflow-hidden">
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-fill"
                      />
                      <div className="absolute inset-0 bg-black/10" />
                      <span className="absolute top-4 left-4 rounded-full bg-primaryBlue text-white text-xs font-semibold px-4 py-1.5 shadow-lg">
                        {product.model}
                      </span>
                    </div>

                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-softBlack">
                        {product.name}
                      </h3>

                      <div className="mt-3 flex flex-wrap gap-4 text-xs text-softGray">
                        <span className="flex items-center gap-1">
                          <GiWaterDrop className="text-primaryGreen" />
                          {product.flow}
                        </span>
                        <span className="flex items-center gap-1">
                          <FiArrowRight className="text-primaryOrange" />
                          {product.head}
                        </span>
                      </div>

                      <div className="my-4 border-t border-gray-200" />

                      <p className="text-sm text-softGray leading-relaxed">
                        {truncateText(product.description, 28)}
                      </p>

                      <button
                        onClick={() => setOpenProduct(product)}
                        className="mt-2 text-xs font-semibold text-primaryBlue hover:text-primaryOrange transition inline-flex items-center gap-1"
                      >
                        Read More <FiArrowRight className="text-[10px]" />
                      </button>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {product.applications.slice(0, 3).map((app, i) => (
                          <span
                            key={i}
                            className="text-[11px] bg-gray-100 text-softBlack px-3 py-1 rounded-full"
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
            <div className="flex justify-center items-center gap-2 mt-5 flex-wrap px-4">
              {products.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSlide(index)}
                  className={`transition-all duration-300 rounded-full ${activeSlide === index
                    ? "w-8 h-2.5 bg-PrimaryBlue"
                    : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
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
                className="group rounded-3xl bg-white border border-gray-200 shadow-[0_18px_55px_rgba(0,0,0,0.08)] hover:shadow-[0_24px_70px_rgba(0,0,0,0.12)] transition-all duration-400 hover:-translate-y-1.5 overflow-hidden"
              >
                <div className="relative h-52 overflow-hidden ">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain group-hover:scale-110 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-black/10" />
                  <span className="absolute top-4 left-4 rounded-full bg-PrimaryBlue text-white text-xs font-semibold px-4 py-1.5 shadow-lg">
                    {product.model}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-softBlack">
                    {product.name}
                  </h3>

                  <p className="mt-1 text-xs uppercase tracking-wide text-darkGray line-clamp-1">
                    {product.type}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-softGray">
                    <span className="flex items-center gap-1">
                      <GiWaterDrop className="text-primaryGreen" />
                      {product.flow}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiArrowRight className="text-primaryOrange" />
                      {product.head}
                    </span>
                    {product.temperature && (
                      <span className="text-[11px]">
                        Temp: {product.temperature}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 border-t border-gray-200 pt-4">
                    <p className="text-sm text-softGray leading-relaxed">
                      {truncateText(product.description, 32)}
                    </p>
                    <button
                      onClick={() => setOpenProduct(product)}
                      className="mt-2 text-xs font-semibold text-primaryBlue hover:text-primaryOrange transition inline-flex items-center gap-1"
                    >
                      Read More <FiArrowRight className="text-[10px]" />
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {product.applications.slice(0, 3).map((app, i) => (
                      <span
                        key={i}
                        className="text-[11px] bg-gray-100 text-softBlack px-3 py-1 rounded-full"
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
      </div>

      {/* Description Popup - Responsive with max-height */}
      {openProduct && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setOpenProduct(null);
            }
          }}
        >
          <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-gray-200 max-h-[600px] flex flex-col">
            {/* Fixed Header */}
            <div className="flex-shrink-0 p-4 md:p-6 pb-0 border-b border-gray-100">
              <button
                onClick={() => setOpenProduct(null)}
                className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-softBlack hover:bg-gray-200 z-10"
                aria-label="Close"
              >
                <FiX />
              </button>

              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-darkGray">
                {openProduct.model}
              </p>
              <h3 className="mt-2 text-lg md:text-xl font-semibold text-softBlack pr-8">
                {openProduct.name}
              </h3>
              <p className="mt-1 text-xs text-softGray pb-4">
                {openProduct.type}
              </p>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 pt-4">
              <div className="text-sm text-softGray leading-relaxed space-y-4">
                {/* Quick Stats */}
                <div className="flex flex-wrap gap-3 p-3 bg-gray-50 rounded-xl">
                  <span className="flex items-center gap-1.5 text-xs">
                    <GiWaterDrop className="text-primaryGreen" />
                    <span className="font-medium text-softBlack">Flow:</span>{" "}
                    {openProduct.flow}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs">
                    <FiArrowRight className="text-primaryOrange" />
                    <span className="font-medium text-softBlack">Head:</span>{" "}
                    {openProduct.head}
                  </span>
                  {openProduct.temperature && (
                    <span className="text-xs">
                      <span className="font-medium text-softBlack">Temp:</span>{" "}
                      {openProduct.temperature}
                    </span>
                  )}
                  {openProduct.materials && (
                    <span className="text-xs">
                      <span className="font-medium text-softBlack">
                        Materials:
                      </span>{" "}
                      {openProduct.materials}
                    </span>
                  )}
                </div>

                <p>{openProduct.description}</p>

                {openProduct.keyFeatures && (
                  <div>
                    <p className="text-xs font-semibold text-softBlack uppercase tracking-wide mb-2">
                      Key Features
                    </p>
                    <ul className="space-y-1.5">
                      {openProduct.keyFeatures.map((f, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-softGray"
                        >
                          <FiCheckCircle className="mt-0.5 text-primaryGreen flex-shrink-0 text-xs" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {openProduct.applications && (
                  <div>
                    <p className="text-xs font-semibold text-softBlack uppercase tracking-wide mb-2">
                      Typical Applications
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {openProduct.applications.map((app, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-gray-100 text-softBlack px-3 py-1.5 rounded-full"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Fixed Footer */}
            <div className="flex-shrink-0 p-4 md:p-6 pt-0 border-t border-gray-100">
              <div className="flex justify-end pt-4">
                <button
                  onClick={() => setOpenProduct(null)}
                  className="px-4 py-2 text-sm font-semibold text-white bg-primaryBlue hover:bg-primaryOrange transition rounded-full inline-flex items-center gap-1.5"
                >
                  Close <FiX className="text-xs" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};






// =============== SPARES SECTION (RESPONSIVE CAROUSEL) ===============
const SparesSection = () => {
  const scrollContainer = useRef(null);

  // 10 Dummy Spares Data
  const spares = [
  {
    id: 1,
    name: "Spare Part",
    description: "OEM grade durable replacement part.",
    image: "/CompanyImage/Spareparts/spares-parts.png",
  },
  {
    id: 2,
    name: "Spare Part",
    description: "OEM grade durable replacement part.",
    image: "/CompanyImage/Spareparts/spares-parts-02.png",
  },
  {
    id: 3,
    name: "Spare Part",
    description: "OEM grade durable replacement part.",
    image: "/CompanyImage/Spareparts/spares-parts-03.png",
  },
  {
    id: 4,
    name: "Spare Part",
    description: "OEM grade durable replacement part.",
    image: "/CompanyImage/Spareparts/spares-parts-04.png",
  },
  {
    id: 5,
    name: "Spare Part",
    description: "OEM grade durable replacement part.",
    image: "/CompanyImage/Spareparts/spares-parts-05.png",
  },
  {
    id: 6,
    name: "Spare Part",
    description: "OEM grade durable replacement part.",
    image: "/CompanyImage/Spareparts/spares-parts-06.png",
  },
  {
    id: 7,
    name: "Spare Part",
    description: "OEM grade durable replacement part.",
    image: "/CompanyImage/Spareparts/spares-parts-07.png",
  },
  {
    id: 8,
    name: "Spare Part",
    description: "OEM grade durable replacement part.",
    image: "/CompanyImage/Spareparts/spares-parts-08.png",
  },
  {
    id: 9,
    name: "Spare Part",
    description: "OEM grade durable replacement part.",
    image: "/CompanyImage/Spareparts/spares-parts-09.png",
  },
  {
    id: 10,
    name: "Spare Part",
    description: "OEM grade durable replacement part.",
    image: "/CompanyImage/Spareparts/spares-parts-10.png",
  },
  {
    id: 11,
    name: "Spare Part",
    description: "OEM grade durable replacement part.",
    image: "/CompanyImage/Spareparts/spares-parts-11.png",
  },
  {
    id: 12,
    name: "Spare Part",
    description: "OEM grade durable replacement part.",
    image: "/CompanyImage/Spareparts/spares-parts-12.png",
  },
  {
    id: 13,
    name: "Spare Part",
    description: "OEM grade durable replacement part.",
    image: "/CompanyImage/Spareparts/spares-parts-13.png",
  },
];

  const scroll = (direction) => {
    if (scrollContainer.current) {
      const { current } = scrollContainer;
      // Scroll by width of container (desktop) or width of card (mobile)
      const scrollAmount = current.clientWidth / (window.innerWidth >= 768 ? 3 : 1);

      current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="spares-carousel" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative bg element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primaryBlue/5 rounded-full blur-3xl -z-0 translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <span className="flex items-center gap-2 text-primaryOrange font-bold text-sm tracking-widest uppercase mb-2">
              <FiTool /> Genuine Parts
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-softBlack">
              Precision Engineering Spares
            </h2>
            <p className="mt-3 text-softGray">
              Keep your plant running with our range of high-quality OEM spares.
            </p>
          </div>

          {/* Controls */}
          <div className="flex gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-softBlack hover:bg-primaryBlue hover:text-white hover:border-primaryBlue transition-all shadow-sm"
            >
              <FiArrowLeft size={20} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-softBlack hover:bg-primaryBlue hover:text-white hover:border-primaryBlue transition-all shadow-sm"
            >
              <FiArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative -mx-4 md:mx-0">
          <div
            ref={scrollContainer}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-6 px-4 md:px-0 pb-10"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {spares.map((spare) => (
              <div
                key={spare.id}
                className="min-w-[85vw] md:min-w-[calc(33.333%-16px)] snap-center"
              >
                <div className="bg-white rounded-xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] transition-all duration-300 group h-full">
                  <div className="h-48 overflow-hidden rounded-t-xl relative">
                    <img
                      src={spare.image}
                      alt={spare.name}
                      className="w-full h-full object-contain transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-black/10"></div>
                    {/* <div className="absolute top-3 left-3 bg-white/90 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide text-softBlack">
                      OEM Part
                    </div> */}
                  </div>
                  <div className="p-5">
                    <h4 className="text-lg font-bold text-softBlack group-hover:text-primaryBlue transition-colors">
                      {spare.name}
                    </h4>
                    {/* <span className="text-xs text-gray-400 font-mono">
                      {spare.name}
                    </span> */}
                    <p className="mt-3 text-sm text-softGray">
                      {spare.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// =============== THIRD SECTION – SERVICES RELATED TO PRODUCT PAGE ===============
const ProductServicesSection = () => {
  // Based on PDF page 5 – cane cutting knives & Corrocoat
  const cards = [
    {
      icon: <GiGearHammer className="text-3xl" />,
      title: "Cane Cutting Knives & Hammers",
      image:
        "/CompanyImage/Products/Corroat.png",
      description:
        "High‑strength alloy steel knives and hammers for sugar mill cane preparation systems, offering superior cutting and impact performance.",
      bullets: [
        "Manufactured from premium wear‑resistant alloys",
        "Balanced design for clean cutting and efficient fibrization",
        "Precision machining and heat treatment for consistent quality",
        "Durable construction reduces downtime and replacement frequency",
        "Custom profiles tailored to your machine and process needs",
      ],
    },
    {
      icon: <FiShield className="text-3xl" />,
      title: "Corrocoat Coating Services",
      image:
        "/CompanyImage/Products/Cane-Cutting-Hammer.png",
      description:
        "Advanced internal coating solutions to protect pump casings, impellers and wear components from corrosion and erosion.",
      bullets: [
        "Prevents corrosion, erosion, scaling and chemical attack",
        "Smooth coated surfaces improve hydraulic efficiency",
        "Extends service life of critical wetted parts",
        "Reduces maintenance costs and repair frequency",
        "Ideal for aggressive and high‑wear process duties",
      ],
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-primaryBlue/10 text-primaryBlue px-5 py-2 text-xs md:text-sm font-semibold tracking-wider uppercase">
            <FiTool />
            Application Services
          </span>
          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-softBlack">
            Sugar Mill & Corrosion Protection Solutions
          </h2>
          <p className="mt-4 text-sm md:text-base text-softGray leading-relaxed">
            Enhance pump life, cane preparation efficiency and plant reliability
            with engineered knives, hammers and specialist coating services.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="rounded-2xl overflow-hidden border border-gray-200 bg-white  shadow-[0_16px_45px_rgba(0,0,0,0.06)] hover:shadow-[0_24px_70px_rgba(0,0,0,0.10)] hover:border-primaryGreen/40 transition"
            >
              <div className="relative h-56 md:h-84 w-full overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full overflow-hidden object-contain group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-black/20" />


              </div>
              <div className="p-6 md:p-8">

                <h3 className=" text-xl font-semibold text-softBlack">
                  {card.title}
                </h3>

                <p className="mt-3 text-sm text-softGray leading-relaxed">
                  {card.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {card.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-softBlack"
                    >
                      <FiCheckCircle className="mt-0.5 text-primaryGreen flex-shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// =============== MAIN PRODUCT PAGE WRAPPER ===============
const ProductPage = () => {
  return (
    <>
      <ProductHeroSection />
      <ProductsSection />
      <SparesSection />
      <ProductServicesSection />
    </>
  );
};

export default ProductPage;