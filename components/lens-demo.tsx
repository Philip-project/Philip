"use client";

import React, { useState, useEffect } from "react";
import { Lens } from "@/components/ui/lens";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

// Reusable Typewriter / Typing Text Component that loops through a list of texts
function TypewriterText({ texts, delay = 2000, typingSpeed = 60, deletingSpeed = 30 }: { 
  texts: string[]; 
  delay?: number; 
  typingSpeed?: number; 
  deletingSpeed?: number;
}) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = texts[currentTextIndex];

    if (!isDeleting) {
      if (displayedText.length < fullText.length) {
        timer = setTimeout(() => {
          setDisplayedText(fullText.substring(0, displayedText.length + 1));
        }, typingSpeed);
      } else {
        // Pause at full text before starting deletion
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, delay);
      }
    } else {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(fullText.substring(0, displayedText.length - 1));
        }, deletingSpeed);
      } else {
        setIsDeleting(false);
        setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentTextIndex, texts, delay, typingSpeed, deletingSpeed]);

  return (
    <span className="text-neutral-200 text-sm md:text-base leading-relaxed tracking-wide min-h-[4rem] block">
      {displayedText}
      <span className="inline-block w-1.5 h-4 ml-1 bg-blue-500 animate-[pulse_0.8s_infinite]" />
    </span>
  );
}

interface CardData {
  title: string;
  badge: string;
  image: string;
  beamsColor1: string;
  beamsColor2: string;
  beamsColor3: string;
  sentences: string[];
}

const CARDS_DATA: CardData[] = [
  {
    title: "Cryptographic Seal",
    badge: "Anti-Forgery",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    beamsColor1: "#10B981", // Emerald/Mint
    beamsColor2: "#059669", 
    beamsColor3: "#047857",
    sentences: [
      "Every certificate is secured with a state-of-the-art cryptographic signature seal.",
      "Ensures zero tampering and absolute integrity of critical credentials.",
      "Deployable in seconds over secure decentralized nodes."
    ]
  },
  {
    title: "Instant Verification QR",
    badge: "1-Tap Scan",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=800&auto=format&fit=crop",
    beamsColor1: "#3B82F6", // Blue
    beamsColor2: "#1D4ED8",
    beamsColor3: "#1E40AF",
    sentences: [
      "Employers can verify the authenticity instantly via automated web QR scanning codes.",
      "Connects seamlessly to public white-labeled verification pages.",
      "Enables physical-to-digital validation pathways worldwide."
    ]
  },
  {
    title: "Premium Foil Embossing",
    badge: "High Fidelity",
    image: "https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=800&auto=format&fit=crop",
    beamsColor1: "#F59E0B", // Gold amber
    beamsColor2: "#D97706",
    beamsColor3: "#B45309",
    sentences: [
      "Stunning high-fidelity design templates that captivate visual audiences.",
      "Provides elegant golden borders, custom watermark seals, and crisp layouts.",
      "Perfect for premium professional awards and luxury credentials."
    ]
  }
];

export default function LensDemo() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-[#AF53FF] bg-[#AF53FF]/10 px-4 py-2 rounded-full inline-block mb-4 border border-[#AF53FF]/20">
          Interactive Microscopic Detail
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white font-display tracking-tight leading-tight">
          Inspect Absolute Authenticity
        </h2>
        <p className="mt-4 text-base md:text-lg text-neutral-400">
          Hover over the credentials below to activate our high-definition magnifier lens. Explore the exact pixel-perfect security structures used by MixCertificate.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {CARDS_DATA.map((card, idx) => (
          <LensCard key={idx} card={card} />
        ))}
      </div>
    </div>
  );
}

function LensCard({ card }: { card: CardData; key?: React.Key }) {
  const [hovering, setHovering] = useState(false);

  return (
    <div 
      className="w-full relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#1D2235] to-[#121318] p-6 lg:p-8 flex flex-col justify-between border border-neutral-800/40 hover:border-neutral-700/60 transition-all duration-300 group shadow-2xl"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <Rays />
      <Beams c1={card.beamsColor1} c2={card.beamsColor2} c3={card.beamsColor3} />
      
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          {/* Badge */}
          <div className="flex justify-between items-center mb-5">
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md bg-neutral-800/80 text-neutral-300 border border-neutral-700/30">
              {card.badge}
            </span>
            <div className="flex space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500/80"></span>
              <span className="w-2 h-2 rounded-full bg-yellow-500/80"></span>
              <span className="w-2 h-2 rounded-full bg-green-500/80"></span>
            </div>
          </div>

          {/* Lens area with Image */}
          <div className="rounded-2xl overflow-hidden border border-neutral-700/30 bg-neutral-900/50 shadow-inner">
            <Lens hovering={hovering} setHovering={setHovering}>
              <img
                src={card.image}
                alt={card.title}
                width={500}
                height={350}
                className="w-full h-48 md:h-56 object-cover rounded-2xl transform group-hover:scale-[1.02] transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </Lens>
          </div>
        </div>

        {/* Text Area */}
        <div className="mt-6 pt-2">
          <motion.div
            animate={{
              filter: hovering ? "blur(1px)" : "blur(0px)",
            }}
            transition={{ duration: 0.2 }}
            className="space-y-3"
          >
            <h3 className="text-white text-xl lg:text-2xl font-bold tracking-tight text-left">
              {card.title}
            </h3>
            
            {/* Typing text animation looped */}
            <div className="text-left py-1 text-neutral-300 font-sans">
              <TypewriterText texts={card.sentences} />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Visual Backdrops

const Beams = ({ c1 = "#6925E7", c2 = "#8A4BFF", c3 = "#802FE3" }: { c1?: string; c2?: string; c3?: string }) => {
  return (
    <svg
      width="380"
      height="315"
      viewBox="0 0 380 315"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute top-0 left-1/2 -translate-x-1/2 w-full pointer-events-none opacity-40 group-hover:opacity-60 transition-opacity duration-500"
    >
      <g filter="url(#filter0_f_card_beams)">
        <circle cx="34" cy="52" r="114" fill={c1} />
      </g>
      <g filter="url(#filter1_f_card_beams)">
        <circle cx="332" cy="24" r="102" fill={c2} />
      </g>
      <g filter="url(#filter2_f_card_beams)">
        <circle cx="191" cy="53" r="102" fill={c3} />
      </g>
      <defs>
        <filter
          id="filter0_f_card_beams"
          x="-192"
          y="-174"
          width="452"
          height="452"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="56"
            result="effect1_foregroundBlur_120_7473"
          />
        </filter>
        <filter
          id="filter1_f_card_beams"
          x="70"
          y="-238"
          width="524"
          height="524"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="80"
            result="effect1_foregroundBlur_120_7473"
          />
        </filter>
        <filter
          id="filter2_f_card_beams"
          x="-71"
          y="-209"
          width="524"
          height="524"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="80"
            result="effect1_foregroundBlur_120_7473"
          />
        </filter>
      </defs>
    </svg>
  );
};

const Rays = ({ className }: { className?: string }) => {
  return (
    <svg
      width="380"
      height="397"
      viewBox="0 0 380 397"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        "absolute left-0 top-0 pointer-events-none z-[1] opacity-35 group-hover:opacity-50 transition-opacity duration-500",
        className
      )}
    >
      <g filter="url(#filter0_f_card_rays)">
        <path
          d="M-37.4202 -76.0163L-18.6447 -90.7295L242.792 162.228L207.51 182.074L-37.4202 -76.0163Z"
          fill="url(#paint0_linear_card_rays)"
        />
      </g>
      <g
        style={{ mixBlendMode: "plus-lighter" }}
        opacity="0.3"
        filter="url(#filter1_f_card_rays)"
      >
        <path
          d="M-109.54 -36.9027L-84.2903 -58.0902L178.786 193.328L132.846 223.731L-109.54 -36.9027Z"
          fill="url(#paint1_linear_card_rays)"
        />
      </g>
      <g
        style={{ mixBlendMode: "plus-lighter" }}
        opacity="0.86"
        filter="url(#filter2_f_card_rays)"
      >
        <path
          d="M-100.647 -65.795L-69.7261 -92.654L194.786 157.229L139.51 197.068L-100.647 -65.795Z"
          fill="url(#paint2_linear_card_rays)"
        />
      </g>
      <g
        style={{ mixBlendMode: "plus-lighter" }}
        opacity="0.31"
        filter="url(#filter3_f_card_rays)"
      >
        <path
          d="M163.917 -89.0982C173.189 -72.1354 80.9618 2.11525 34.7334 30.1553C-11.495 58.1954 -106.505 97.514 -115.777 80.5512C-125.048 63.5885 -45.0708 -3.23233 1.15763 -31.2724C47.386 -59.3124 154.645 -106.061 163.917 -89.0982Z"
          fill="#8A50FF"
        />
      </g>
      <g
        style={{ mixBlendMode: "plus-lighter" }}
        filter="url(#filter4_f_card_rays)"
      >
        <path
          d="M34.2031 13.2222L291.721 269.534"
          stroke="url(#paint3_linear_card_rays)"
        />
      </g>
      <g
        style={{ mixBlendMode: "plus-lighter" }}
        filter="url(#filter5_f_card_rays)"
      >
        <path
          d="M41 -40.9331L298.518 215.378"
          stroke="url(#paint4_linear_card_rays)"
        />
      </g>
      <g
        style={{ mixBlendMode: "plus-lighter" }}
        filter="url(#filter6_f_card_rays)"
      >
        <path
          d="M61.3691 3.8999L317.266 261.83"
          stroke="url(#paint5_linear_card_rays)"
        />
      </g>
      <g
        style={{ mixBlendMode: "plus-lighter" }}
        filter="url(#filter7_f_card_rays)"
      >
        <path
          d="M-1.46191 9.06348L129.458 145.868"
          stroke="url(#paint6_linear_card_rays)"
          strokeWidth="2"
        />
      </g>
      <defs>
        <filter
          id="filter0_f_card_rays"
          x="-49.4199"
          y="-102.729"
          width="304.212"
          height="296.803"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="6"
            result="effect1_foregroundBlur_120_7480"
          />
        </filter>
        <filter
          id="filter1_f_card_rays"
          x="-115.54"
          y="-64.0903"
          width="300.326"
          height="293.822"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="3"
            result="effect1_foregroundBlur_120_7480"
          />
        </filter>
        <filter
          id="filter2_f_card_rays"
          x="-111.647"
          y="-103.654"
          width="317.434"
          height="311.722"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="5.5"
            result="effect1_foregroundBlur_120_7480"
          />
        </filter>
        <filter
          id="filter3_f_card_rays"
          x="-212.518"
          y="-188.71"
          width="473.085"
          height="369.366"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="48"
            result="effect1_foregroundBlur_120_7480"
          />
        </filter>
        <filter
          id="filter4_f_card_rays"
          x="25.8447"
          y="4.84521"
          width="274.234"
          height="273.065"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="4"
            result="effect1_foregroundBlur_120_7480"
          />
        </filter>
        <filter
          id="filter5_f_card_rays"
          x="32.6416"
          y="-49.3101"
          width="274.234"
          height="273.065"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="4"
            result="effect1_foregroundBlur_120_7480"
          />
        </filter>
        <filter
          id="filter6_f_card_rays"
          x="54.0078"
          y="-3.47461"
          width="270.619"
          height="272.68"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="3.5"
            result="effect1_foregroundBlur_120_7480"
          />
        </filter>
        <filter
          id="filter7_f_card_rays"
          x="-9.2002"
          y="1.32812"
          width="146.396"
          height="152.275"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="3.5"
            result="effect1_foregroundBlur_120_7480"
          />
        </filter>
        <linearGradient
          id="paint0_linear_card_rays"
          x1="-57.5042"
          y1="-134.741"
          x2="403.147"
          y2="351.523"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.214779" stopColor="#AF53FF" />
          <stop offset="0.781583" stopColor="#B253FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_card_rays"
          x1="-122.154"
          y1="-103.098"
          x2="342.232"
          y2="379.765"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.214779" stopColor="#AF53FF" />
          <stop offset="0.781583" stopColor="#9E53FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="paint2_linear_card_rays"
          x1="-106.717"
          y1="-138.534"
          x2="359.545"
          y2="342.58"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.214779" stopColor="#9D53FF" />
          <stop offset="0.781583" stopColor="#A953FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="paint3_linear_card_rays"
          x1="72.701"
          y1="54.347"
          x2="217.209"
          y2="187.221"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#AF81FF" />
          <stop offset="1" stopColor="#C081FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="paint4_linear_card_rays"
          x1="79.4978"
          y1="0.191681"
          x2="224.006"
          y2="133.065"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#AF81FF" />
          <stop offset="1" stopColor="#C081FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="paint5_linear_card_rays"
          x1="79.6568"
          y1="21.8377"
          x2="234.515"
          y2="174.189"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#B981FF" />
          <stop offset="1" stopColor="#CF81FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="paint6_linear_card_rays"
          x1="16.119"
          y1="27.6966"
          x2="165.979"
          y2="184.983"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#A981FF" />
          <stop offset="1" stopColor="#CB81FF" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
};
