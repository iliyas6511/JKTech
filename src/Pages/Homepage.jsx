import React from 'react'
import {
  FiSearch,
  FiArrowRight,
  FiPhone,
  FiMail,
  FiMapPin,
  FiCheckCircle,
  FiSettings,
  FiTool,
  FiAward,
  FiClock,
  FiShield
} from "react-icons/fi";
import {
  GiGearHammer,
  GiWaterDrop,
  GiFactory
} from "react-icons/gi";
import {
  MdPrecisionManufacturing,
  MdEngineering
} from "react-icons/md";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from 'react-router-dom';

const HeroSection = () => {
  // Data (from your PDF flyer content)
  const SLIDES = useMemo(
    () => [
      {
        id: 1,
        image:
          "/CompanyImage/Banner-1.png",
        eyebrow: "JK TECHNOLOGY",
        title: "Powering Your Flow With",
        highlight: "Reliable Pumps & Spares",
        description:
          "Premium industrial pumping solutions engineered for performance, reliability, and long service life.",
        tags: ["Made in India", "Industrial Grade", "High Efficiency"],
        ctaPrimary: { label: "Get Enquiry", href: "#products" },
        // ctaSecondary: { label: "Get a Quote", href: "#quote" },
      },
      {
        id: 2,
        image:
          "/CompanyImage/banner-2.png",
        eyebrow: "PROCESS & SOLID HANDLING",
        title: "Heavy Duty",
        highlight: "Pump Models",
        description:
          "Built for demanding industries with robust construction and stable performance across operating ranges.",
        tags: ["Process Pumps", "Solid Handling", "Low Maintenance"],
        ctaPrimary: { label: "Get Enquiry", href: "#models" },
        // ctaSecondary: { label: "Talk to Sales", href: "#contact" },
      },
      {
        id: 3,
        image:
          "/CompanyImage/Banner-3.jpg",
        eyebrow: "SPARES & SERVICES",
        title: "Complete Range of",
        highlight: "Pump Spare Parts",
        description:
          "Spare parts and service support designed to keep your operations running smoothly with minimal downtime.",
        tags: ["OEM Spares", "Fast Support", "Trusted Quality"],
        ctaPrimary: { label: "Get Enquiry", href: "#spares" },
        // ctaSecondary: { label: "Service Request", href: "#service" },
      },
    ],
    []
  );

  const [currentSlide, setCurrentSlide] = useState(0);

  // Pause autoplay while user is interacting (arrows/dots/swipe)
  const [isPaused, setIsPaused] = useState(false);
  const pauseTimerRef = useRef(null);

  const pauseAutoplay = useCallback((ms = 6000) => {
    setIsPaused(true);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => setIsPaused(false), ms);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  }, [SLIDES.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  }, [SLIDES.length]);

  // Autoplay (continues when user stops interacting)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide, isPaused]);

  useEffect(() => {
    return () => {
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    };
  }, []);

  // Touch swipe (below md no arrows; works on touch too)
  const touchStartX = useRef(0);
  const touchDeltaX = useRef(0);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
    pauseAutoplay();
  };

  const onTouchMove = (e) => {
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  };

  const onTouchEnd = () => {
    const threshold = 50; // px
    if (touchDeltaX.current > threshold) prevSlide();
    else if (touchDeltaX.current < -threshold) nextSlide();
    touchStartX.current = 0;
    touchDeltaX.current = 0;
  };

  return (
    <section className="relative h-[520px] md:h-[720px] overflow-hidden bg-black">
      {/* Slides track */}
      <div
        className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {SLIDES.map((slide) => (
          <div
            key={slide.id}
            className="relative min-w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            {/* Overlay: 20% black (spec) */}
            <div className="absolute inset-0 bg-black/20" />

            {/* Subtle vignette for premium depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-black/10" />

            {/* Content */}
            <div className="relative h-full flex items-center justify-start ml-0 md:ml-16 px-4">
              {/* Premium card */}
              <div className="w-full max-w-2xl">
                <div
                  className="
                    mx-auto text-center md:text-left
                    rounded-2xl md:rounded-3xl
                    border border-white/15
                    bg-white/10 backdrop-blur-xl
                    shadow-[0_20px_80px_rgba(0,0,0,0.45)]
                    px-6 py-8 md:px-10 md:py-10
                  "
                >


                  <h1 className="text-2xl md:text-4xl font-semibold leading-tight text-white">
                    {slide.title}{" "}
                    <span className="font-semibold text-white">
                      {slide.highlight}
                    </span>
                  </h1>

                  <p className="mt-4 md:mt-5 text-sm md:text-base text-white/85 max-w-2xl mx-auto md:mx-0">
                    {slide.description}
                  </p>



                  {/* CTAs */}
                  <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                    <a
                      href={slide.ctaPrimary.href}
                      onClick={() => pauseAutoplay()}
                      className="
                        inline-flex items-center justify-center
                        rounded-xl px-5 py-3
                        bg-white text-black
                        font-semibold
                        shadow-[0_12px_40px_rgba(0,0,0,0.35)]
                        hover:bg-white/90 transition
                      "
                    >
                      {slide.ctaPrimary.label}
                    </a>

                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows: only >= md */}
      <div className="hidden md:block">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => {
            pauseAutoplay();
            prevSlide();
          }}
          className="
            absolute left-5 top-1/2 -translate-y-1/2
            h-11 w-11 rounded-full
            border border-white/20 bg-black/20 backdrop-blur
            text-white
            hover:bg-black/30 transition
            shadow-[0_14px_40px_rgba(0,0,0,0.35)]
          "
        >
          <span className="sr-only">Previous</span>
          <svg viewBox="0 0 24 24" className="mx-auto h-5 w-5" fill="none">
            <path
              d="M15 18l-6-6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          aria-label="Next slide"
          onClick={() => {
            pauseAutoplay();
            nextSlide();
          }}
          className="
            absolute right-5 top-1/2 -translate-y-1/2
            h-11 w-11 rounded-full
            border border-white/20 bg-black/20 backdrop-blur
            text-white
            hover:bg-black/30 transition
            shadow-[0_14px_40px_rgba(0,0,0,0.35)]
          "
        >
          <span className="sr-only">Next</span>
          <svg viewBox="0 0 24 24" className="mx-auto h-5 w-5" fill="none">
            <path
              d="M9 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => {
              pauseAutoplay();
              setCurrentSlide(index);
            }}
            className={`transition-all duration-300 rounded-full ${index === currentSlide
              ? "w-8 h-2.5 bg-white"
              : "w-2.5 h-2.5 bg-white/50 hover:bg-white/80"
              }`}
          />
        ))}
      </div>
    </section>
  );
};












// About/Features Section Component
const AboutSection = () => {
  const features = [
    {
      icon: <GiFactory className="text-3xl" />,
      title: "Made in India",
      description: "Premium quality manufacturing with indigenous excellence"
    },
    {
      icon: <FiShield className="text-3xl" />,
      title: "Reliable Performance",
      description: "Heavy-duty construction for long-lasting industrial service"
    },
    {
      icon: <MdPrecisionManufacturing className="text-3xl" />,
      title: "Precision Engineering",
      description: "Close tolerances and dynamically balanced components"
    },
    {
      icon: <FiTool className="text-3xl" />,
      title: "Easy Maintenance",
      description: "Modular design with quick access to wearing parts"
    }
  ];

  return (
    <section className="py-14 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#283890]/10 text-[#283890] px-4 py-2 text-xs md:text-sm font-semibold tracking-wider uppercase">
            <FiAward />
            Why Choose JK Technology
          </span>
          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-[#393939]">
            Industrial Pump Excellence
          </h2>
          <p className="mt-4 text-sm md:text-base text-[#666666] leading-relaxed">
            Delivering high-performance pumping solutions for chemical, process, sugar,
            paper, and water treatment industries across India.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-[#8E8E8E]/30 bg-white p-6 shadow-sm hover:shadow-lg hover:border-[#283890]/30 transition"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#283890]/10 text-[#283890] group-hover:bg-[#283890] group-hover:text-white transition">
                {feature.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#393939]">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-[#666666] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// import { useState, useRef, useEffect } from 'react';
// import { GiWaterDrop } from 'react-icons/gi';
// import { FiArrowRight } from 'react-icons/fi';
const truncateText = (text, words = 30) => {
  const arr = text.trim().split(/\s+/);
  if (arr.length <= words) return text;
  return arr.slice(0, words).join(" ") + "...";
};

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

          {/* View All */}
          <div className="mt-16 flex justify-center">
            <Link to={"/products"}>
              <button className="rounded-full bg-[#283890] text-white px-10 py-4 font-semibold shadow-xl hover:bg-[#D94441] transition duration-300">
                View All Products
              </button>
            </Link>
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


// Services/Spares Section Component
const ServicesSection = () => {
  const services = [
    {
      icon: <FiSettings className="text-4xl" />,
      title: "Pump Spare Parts",
      description: "Comprehensive range of genuine spares including impellers, casings, shafts, bearings, and seals for all pump models.",
      features: ["Impellers & Casings", "Shafts & Sleeves", "Bearings & Seals", "Wear Rings"]
    },
    {
      icon: <GiGearHammer className="text-4xl" />,
      title: "Cane Cutting Knives & Hammers",
      description: "High-strength alloy steel knives and hammers for sugar mill cane preparation systems with superior cutting performance.",
      features: ["Precision Machined", "Heat Treated", "Long Service Life", "Custom Designs"]
    },
    {
      icon: <MdEngineering className="text-4xl" />,
      title: "Corrocoat Coating Services",
      description: "Advanced protective coating for pump internals to prevent corrosion, erosion, and improve hydraulic efficiency.",
      features: ["Corrosion Protection", "Extended Life", "Better Efficiency", "Cost Reduction"]
    }
  ];

  return (
    <section className="py-14 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#D94441]/10 text-[#D94441] px-4 py-2 text-xs md:text-sm font-semibold tracking-wider uppercase">
            <FiTool />
            Services & Spares
          </span>
          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-[#393939]">
            Complete Support Solutions
          </h2>
          <p className="mt-4 text-sm md:text-base text-[#666666]">
            Beyond pumps – comprehensive spare parts, accessories, and specialized services
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="rounded-2xl border border-[#8E8E8E]/30 bg-white p-6 md:p-8 hover:border-[#256B5E]/50 hover:shadow-lg transition"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#256B5E]/10 text-[#256B5E]">
                {service.icon}
              </div>

              <h3 className="mt-5 text-xl font-semibold text-[#393939]">
                {service.title}
              </h3>

              <p className="mt-3 text-sm text-[#666666] leading-relaxed">
                {service.description}
              </p>

              <ul className="mt-5 space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#393939]">
                    <FiCheckCircle className="text-[#256B5E] mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#283890] hover:text-[#D94441] transition">
                Learn More <FiArrowRight />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section Component
const CTASection = () => {
  return (
    <section className="py-14 md:py-16 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl border border-[#8E8E8E]/30 bg-[#283890] text-white shadow-[0_22px_70px_rgba(40,56,144,0.3)]">
          {/* Decorative shapes */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative grid gap-10 md:grid-cols-2 items-center p-8 md:p-12">
            {/* Left content */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs tracking-wider uppercase">
                <FiShield />
                Get Expert Consultation
              </span>

              <h3 className="mt-5 text-2xl md:text-4xl font-bold leading-tight">
                Need the Right Pump Solution?
              </h3>

              <p className="mt-4 text-white/85 text-sm md:text-base max-w-xl leading-relaxed">
                Our technical team is ready to help you select the perfect pump for your
                industrial application. Get expert guidance on specifications, installation,
                and maintenance.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white text-[#283890] px-6 py-3.5 font-semibold hover:bg-[#f5f5f5] transition">
                  <FiPhone />
                  Call: 9370855800
                </button>

                <button className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 font-semibold hover:bg-white/20 transition">
                  <FiMail />
                  Email Inquiry
                </button>
              </div>

              <p className="mt-5 text-xs text-white/60">
                Available Mon-Sat, 9 AM - 6 PM IST
              </p>
            </div>

            {/* Right info card */}
            <div className="md:justify-self-end w-full">
              <div className="rounded-2xl bg-white p-6 md:p-8 text-[#393939] border border-[#8E8E8E]/30 shadow-xl">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#8E8E8E]">
                  What We Offer
                </p>

                <ul className="mt-5 space-y-4 text-sm text-[#393939]">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-[#256B5E] flex-shrink-0" />
                    <span>Custom pump selection based on your process requirements</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-[#256B5E] flex-shrink-0" />
                    <span>Technical specifications and performance curves</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-[#256B5E] flex-shrink-0" />
                    <span>Installation guidance and commissioning support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-[#256B5E] flex-shrink-0" />
                    <span>Genuine spare parts availability and fast delivery</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-[#256B5E] flex-shrink-0" />
                    <span>Maintenance and troubleshooting assistance</span>
                  </li>
                </ul>

                <div className="mt-6 rounded-xl bg-[#283890]/5 border border-[#283890]/10 p-4">
                  <p className="text-sm font-semibold text-[#283890]">
                    Made in India 🇮🇳
                  </p>
                  <p className="text-xs text-[#666666] mt-1">
                    Supporting indigenous manufacturing with world-class quality standards
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};



// Main Homepage Component
const Homepage = () => {
  return (
    <>

      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <ServicesSection />
      <CTASection />


    </>
  );
};

export default Homepage;