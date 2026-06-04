import React, { useState, useEffect } from "react";
import HeroParallaxDemo from "@/components/hero-parallax-demo";
import { FlipWords } from "@/components/ui/flip-words";
import { ArrowRight, Menu, X, Laptop, Shield, Sparkles, Zap, Award, Sliders } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const featureFlipWords = [
  "Certificate Generation",
  "Personalized Templates",
  "Swift Delivery",
  "Web-Based Access",
  "Bulk Certificate Generation",
  "User Access Management",
  "Verified Authenticity",
  "Role-Based Access Control",
  "Data Insights & Analytics",
  "Certificate Hosting",
  "Social Media Sharing",
  "LinkedIn Certificate Integration",
  "Watermark Protection",
  "Query & Support",
  "Safe & Secure Platform",
  "Branding & Customization",
  "White-Labeled Portal",
  "Forms & Lead Generation",
  "Webhook Integration",
  "Digital Badges",
  "Ticketing System Support",
];

// ----------------- PREMIUM SAAS HELPER COMPONENTS -----------------

function TypewriterHeading({ text, onComplete }: { text: string; onComplete: () => void }) {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 60); // 60ms typing speed as requested
      return () => clearTimeout(timeout);
    } else {
      const delayTimeout = setTimeout(() => {
        onComplete();
      }, 300);
      return () => clearTimeout(delayTimeout);
    }
  }, [currentIndex, text, onComplete]);

  return (
    <span className="relative inline-flex items-center">
      <span>{displayedText}</span>
      <span className="inline-block w-1.5 h-[26px] sm:h-[36px] md:h-[46px] ml-1.5 bg-[#8B5CF6] align-middle animate-[pulse_0.8s_infinite]" />
    </span>
  );
}

function LetterByLetterTitle({ text, delay = 0 }: { text: string; delay?: number }) {
  const letters = Array.from(text);

  return (
    <span className="inline-block">
      {letters.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.7, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.3,
            delay: delay + i * 0.05,
            ease: "easeOut"
          }}
          className="inline-block"
          style={{ whiteSpace: "pre" }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

function SaaSUsefulBenefits() {
  const [headingDone, setHeadingDone] = useState(false);

  const benefits = [
    {
      title: "Efficiency",
      description: "Save time and resources with automated certificate generation using CSV uploads, APIs, and bulk processing.",
      icon: Zap,
      gradient: "from-rose-500 to-pink-500", // Red/Pink
      glowColor: "rgba(244, 63, 94, 0.25)",
      borderColor: "group-hover:border-rose-500/40",
      iconGlow: "bg-rose-500/20 shadow-[0_0_20px_rgba(244,63,94,0.35)]",
      badgeColor: "text-rose-500 bg-rose-500/10 border-rose-500/20"
    },
    {
      title: "Credibility",
      description: "Host certificates on your branded portal and build trust through secure verification and authentication.",
      icon: Award, // Green/Emerald
      gradient: "from-emerald-400 to-teal-500",
      glowColor: "rgba(16, 185, 129, 0.25)",
      borderColor: "group-hover:border-emerald-500/40",
      iconGlow: "bg-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.35)]",
      badgeColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20"
    },
    {
      title: "Personalization",
      description: "Make informed decisions using analytics, reporting dashboards, and recipient engagement insights.",
      icon: Sliders, // Yellow/Orange
      gradient: "from-amber-400 to-orange-500",
      glowColor: "rgba(245, 158, 11, 0.25)",
      borderColor: "group-hover:border-amber-500/40",
      iconGlow: "bg-amber-500/20 shadow-[0_0_20px_rgba(245,158,11,0.35)]",
      badgeColor: "text-amber-500 bg-amber-500/10 border-amber-500/20"
    }
  ];

  return (
    <section className="relative py-20 sm:py-28 bg-white overflow-hidden border-t border-gray-100 z-10 w-full">
      {/* Background patterns */}
      <div className="absolute inset-0 dotted-bg opacity-70 pointer-events-none -z-10" />
      
      {/* Floating blurred circles */}
      <motion.div 
        animate={{ 
          y: [-12, 12, -12],
          x: [-8, 8, -8]
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-24 left-12 w-48 h-48 rounded-full bg-indigo-500/[0.04] blur-3xl pointer-events-none -z-10" 
      />
      
      <motion.div 
        animate={{ 
          y: [12, -12, 12],
          x: [8, -8, 8]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-20 right-10 w-64 h-64 rounded-full bg-purple-500/[0.04] blur-3xl pointer-events-none -z-10" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header container */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8B5CF6] bg-[#8B5CF6]/10 px-4 py-2 rounded-full inline-block mb-5 border border-[#8B5CF6]/10 shadow-[0_2px_10px_rgba(139,92,246,0.05)]">
            Value Engineered
          </span>
          
          {/* Typing Title with precisely 52px display heading font */}
          <h2 className="font-sans text-[24px] sm:text-[36px] md:text-[52px] font-extrabold tracking-[-1px] text-slate-900 leading-tight mb-4 min-h-0 sm:min-h-[44px] md:min-h-[64px]">
            <TypewriterHeading text="Useful Benefits" onComplete={() => setHeadingDone(true)} />
          </h2>

          {/* Subheading fades in after typing is complete */}
          <div className="min-h-0 sm:min-h-[48px] overflow-hidden">
            <AnimatePresence>
              {headingDone && (
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="text-sm sm:text-base md:text-lg text-slate-500 leading-relaxed font-sans max-w-2xl mx-auto"
                >
                  Discover how MixCertificate transforms digital credentialing into a premium, interactive brand asset with high real-time utility.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Responsive Grid with equal height cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                animate={headingDone ? { opacity: 1, y: 0 } : { opacity: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
                whileHover={{ 
                  y: -8, 
                  boxShadow: `0 30px 60px -15px rgba(15, 12, 90, 0.08), 0 0 25px ${benefit.glowColor}`,
                }}
                className="relative group rounded-[24px] p-6 sm:p-8 md:p-10 flex flex-col justify-between h-full bg-white/40 backdrop-blur-[15px] border border-slate-200/50 hover:bg-white/70 transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(15,12,90,0.02)]"
              >
                {/* Custom styling matching EXACT instructions for rgba translucent glass layer overlay */}
                <div 
                  className="absolute inset-0 rounded-[24px] pointer-events-none -z-10 group-hover:opacity-100 opacity-90 transition-opacity duration-300" 
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                  }}
                />
                
                <div className="flex flex-col h-full justify-between space-y-6">
                  {/* Icon section with glowing circle wrapper */}
                  <div className="flex justify-between items-start">
                    <div className="relative">
                      {/* Icon's glowing backdrop */}
                      <div className={`absolute inset-0 rounded-full ${benefit.iconGlow} scale-110 opacity-70 group-hover:scale-125 transition-all duration-500`} />
                      
                      {/* Gradient icon wrapper */}
                      <div className={`relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br ${benefit.gradient} text-white shadow-md group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="h-6 w-6 stroke-[2.2] animate-[pulse_3s_infinite]" />
                      </div>
                    </div>
                    
                    {/* Tiny premium badge to complement design */}
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${benefit.badgeColor}`}>
                      SaaS Active
                    </span>
                  </div>

                  {/* Text structure */}
                  <div className="flex-grow flex flex-col justify-end">
                    {/* Card Title with letter-by-letter animation once typing is complete (24px, bold) */}
                    <h3 className="text-slate-900 text-[24px] font-bold font-sans tracking-tight mb-3">
                      {headingDone ? (
                        <LetterByLetterTitle text={benefit.title} delay={index * 0.15 + 0.15} />
                      ) : (
                        <span className="opacity-0">{benefit.title}</span>
                      )}
                    </h3>

                    {/* Card Description fading upwards smoothly (16px, color #64748b) */}
                    <motion.p
                      initial={{ opacity: 0, y: 15 }}
                      animate={headingDone ? { opacity: 1, y: 0 } : { opacity: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.15 + 0.35, ease: "easeOut" }}
                      className="text-[#64748b] text-[16px] leading-relaxed font-sans text-left"
                    >
                      {benefit.description}
                    </motion.p>
                  </div>
                </div>

                {/* Bottom line layout support */}
                <div className={`absolute bottom-0 left-8 right-8 h-1 rounded-t-full bg-gradient-to-r ${benefit.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isTrustVideoHovered, setIsTrustVideoHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-800 antialiased overflow-x-hidden">
      {/* Floating Header */}
      <header
        id="navbar-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo with precisely simulated font and dots from the visual instruction */}
          <a href="#" className="flex items-center space-x-2 group">
            <div className="flex items-center text-lg sm:text-2xl font-black font-display tracking-tight">
              <span className="text-blue-600 transition-colors duration-200 group-hover:text-blue-700">Mix</span>
              <span className="text-gray-950">Certificate</span>
            </div>
            {/* Soft accent dot indicator */}
            <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#home"
              className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors duration-200"
            >
              Home
            </a>
            <a
              href="#studios"
              className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors duration-200"
            >
              Our Studios
            </a>
            <a
              href="#products"
              className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors duration-200"
            >
              Showcase
            </a>
            <a
              href="#about"
              className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors duration-200"
            >
              About
            </a>
          </nav>

          {/* Call To Action Button */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#collaborate"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/10 cursor-pointer"
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            id="mobile-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-6 flex flex-col space-y-4 shadow-xl z-40 transition-all duration-300">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-gray-800 hover:text-blue-600 py-2 border-b border-gray-50"
            >
              Home
            </a>
            <a
              href="#studios"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-gray-800 hover:text-blue-600 py-2 border-b border-gray-50"
            >
              Our Studios
            </a>
            <a
              href="#products"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-gray-800 hover:text-blue-600 py-2 border-b border-gray-50"
            >
              Showcase
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-gray-800 hover:text-blue-600 py-2 border-b border-gray-50"
            >
              About
            </a>
            <a
              href="#collaborate"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center w-full px-5 py-3 text-base font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-md"
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow pt-24">
        {/* Parallax Hero Demo Section */}
        <section id="home" className="relative">
          <HeroParallaxDemo />
        </section>

        {/* Unscrolling Tablet-inspired Credential Showcase Section */}
        <section className="py-24 bg-gray-900 text-white border-t border-gray-800 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_10%_30%,rgba(59,130,246,0.15),rgba(255,255,255,0))]"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
            
            {/* Left Corner: Unscrolling tablet-styled card representing ContainerScroll element (medium size) */}
            <div className="lg:col-span-6 flex justify-start w-full">
              <div 
                className="w-full max-w-xl border-[3px] md:border-4 border-[#6C6C6C] p-1 sm:p-2 md:p-4 bg-[#222222] rounded-[20px] md:rounded-[24px] shadow-2xl transition-all duration-300 hover:scale-[1.03] hover:border-blue-600"
                onMouseEnter={() => setIsTrustVideoHovered(true)}
                onMouseLeave={() => setIsTrustVideoHovered(false)}
                style={{
                  boxShadow: "0 20px 50px -10px rgba(0,0,0,0.8)"
                }}
              >
                <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-zinc-800 border border-zinc-700 relative">
                  <iframe
                    className="w-full h-full border-0 absolute inset-0 pointer-events-none"
                    src={isTrustVideoHovered ? "https://www.youtube.com/embed/KdRm2EUCFlc?autoplay=1&mute=1&controls=0&rel=0" : "https://www.youtube.com/embed/KdRm2EUCFlc?controls=0&rel=0"}
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>

            {/* Right Side: Bold Heading Text */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400 bg-blue-950/60 px-3.5 py-1.5 rounded-full inline-block self-start border border-blue-800/30">
                Enterprise Credentialing
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-3xl xl:text-5xl font-black font-display tracking-tight text-white leading-tight">
                Designed to Inspire Trust & Authority
              </h2>
              <p className="text-gray-300 text-lg md:text-xl font-sans leading-relaxed">
                The visual presentation of an award is just as critical as its digital authenticity. MixCertificate marries beautiful high-fidelity templates with cryptographic signatures, providing recipients with credentials they are proud to share.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a 
                  href="#collaborate"
                  className="px-6 py-3.5 font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-lg shadow-blue-500/15 text-center inline-flex items-center justify-center sm:self-start cursor-pointer"
                >
                  Create Your Template
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </div>
            </div>

          </div>
        </section>



        {/* Brand Scroll Animations Section */}
        <section className="w-full bg-white py-12 sm:py-20 border-t border-gray-100 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

              {/* Left Side Content */}
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-black leading-tight min-h-0 lg:min-h-[140px] xl:min-h-[160px]">
                  MixCertificate Features{" "}
                  <span className="block mt-2 text-blue-600 min-h-0 lg:min-h-[50px]">
                    <FlipWords words={featureFlipWords} className="text-blue-600 pl-0 font-extrabold" />
                  </span>
                </h1>

                <p className="mt-6 text-lg text-gray-700 max-w-xl">
                  Create stunning user experiences with modern animations,
                  beautiful UI interactions, and seamless transitions that
                  captivate your audience.
                </p>

                <div className="mt-8 flex gap-4">
                  <a
                    href="#collaborate"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-black hover:bg-gray-800 text-white font-semibold transition"
                  >
                    Get Started
                  </a>

                  <a
                    href="#studios"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-gray-300 text-gray-800 font-semibold hover:bg-gray-100 transition"
                  >
                    Learn More
                  </a>
                </div>
              </div>

              {/* Right Side Image */}
              <div className="flex justify-center lg:justify-end">
                <img
                  src="https://i.pinimg.com/1200x/0f/3f/ce/0f3fce05747ac1686ab8282249f79d55.jpg"
                  alt="Hero Preview"
                  className="w-full max-w-[650px] rounded-3xl shadow-2xl border border-gray-200"
                  referrerPolicy="no-referrer"
                  draggable={false}
                />
              </div>

            </div>
          </div>
        </section>

        {/* Brand New Useful Benefits Section */}
        <SaaSUsefulBenefits />

        {/* Studios Info Section */}
        <section id="studios" className="py-16 sm:py-24 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full inline-block mb-4">
                Our Capabilities
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-black font-display tracking-tight text-gray-900">
                Pioneering the Future of Digital Credentials
              </h2>
              <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-600">
                Generate high-security, beautiful, and verifiable digital certificates in bulk for your institution.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
              {/* Feature 1 */}
              <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 group">
                <div className="h-12 w-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold font-display text-gray-900 mb-3">Stunning Templates</h3>
                <p className="text-gray-600 leading-relaxed">
                  Choose from professionally crafted layouts with responsive styling, crisp typography, and customized branding fields.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 group">
                <div className="h-12 w-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Laptop className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold font-display text-gray-900 mb-3">Next-Gen Frameworks</h3>
                <p className="text-gray-600 leading-relaxed">
                  Engineered using cutting-edge technologies like React 19, Motion, and Tailwind CSS v4.0 to guarantee smooth layouts at ultra-low latency.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 group">
                <div className="h-12 w-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold font-display text-gray-900 mb-3">Tamper-Proof Verification</h3>
                <p className="text-gray-600 leading-relaxed">
                  Secure cryptographic signatures and instant validation QR structures prevent forgery and ensure immediate authenticability.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic Action Banner */}
        <section id="collaborate" className="py-20 bg-blue-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.3),rgba(255,255,255,0))]"></div>
          <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-white mb-6">
              Ready to automate your credential infrastructure?
            </h2>
            <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-sans leading-relaxed">
              We empower modern universities, online bootcamps, and enterprise clients to generate and dispatch trusted visual awards in minutes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:contact@mixcertificate.co"
                className="inline-flex items-center justify-center px-8 py-4 font-bold text-blue-900 bg-white hover:bg-blue-50 rounded-2xl transition-all duration-200 cursor-pointer shadow-lg w-full sm:w-auto"
              >
                Launch MixCertificate
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a
                href="#products"
                className="inline-flex items-center justify-center px-8 py-4 font-bold text-white border border-blue-700 hover:bg-blue-850 rounded-2xl transition-all duration-200 w-full sm:w-auto"
              >
                Browse Projects
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Modern Humble Footer */}
      <footer id="main-footer" className="bg-gray-900 text-white py-12 border-t border-gray-800 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2">
            <span className="text-blue-500 font-extrabold text-xl font-display">Mix</span>
            <span className="font-extrabold text-xl font-display">Certificate</span>
          </div>
          <p className="text-gray-400 text-sm font-sans">
            &copy; {new Date().getFullYear()} MixCertificate Studio. Structured, beautiful, and performant. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
