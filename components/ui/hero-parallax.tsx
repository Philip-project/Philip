"use client";
import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "motion/react";
import { FlipWords } from "@/components/ui/flip-words";



export const HeroParallax = ({
  products,
}: {
  products: {
    title: string;
    link: string;
    thumbnail: string;
  }[];
}) => {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  const ref = React.useRef(null);
  
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const xMax = isMobile ? 150 : 800;
  const xMin = isMobile ? -150 : -800;
  const rotateXdeg = isMobile ? 2 : 12;
  const rotateZdeg = isMobile ? 3 : 15;
  const translateYStart = isMobile ? -60 : -350;
  const translateYEnd = isMobile ? 100 : 350;

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, xMax]),
    springConfig
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, xMin]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [rotateXdeg, 0]),
    springConfig
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.3, 1]),
    springConfig
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [rotateZdeg, 0]),
    springConfig
  );
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 1], [translateYStart, translateYEnd]),
    springConfig
  );
  return (
    <div
      ref={ref}
      className="h-[180vh] md:h-[300vh] py-10 overflow-hidden antialiased relative flex flex-col self-auto [perspective:1000px] [transform-style:preserve-3d]"
    >
      <Header />
      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className=""
      >
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-6 md:space-x-20 mb-8 md:mb-20">
          {firstRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row mb-8 md:mb-20 space-x-6 md:space-x-20">
          {secondRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateXReverse}
              key={product.title}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-6 md:space-x-20">
          {thirdRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export const Header = () => {
  const words = ["Certificates", "Credentials", "Diplomas", "Badges", "Awards"];

  return (
    <div className="max-w-7xl relative mx-auto py-10 md:py-20 px-4 sm:px-6 lg:px-8 w-full left-0 top-0">
      <h1 className="text-[32px] sm:text-[44px] md:text-[56px] lg:text-[72px] font-extrabold tracking-tight text-gray-900 leading-none min-h-0 sm:min-h-[110px] md:min-h-[150px] lg:min-h-[180px]">
        The ultimate <br />
        <span className="inline-block shadow-none"><FlipWords words={words} className="text-blue-600 pl-0 font-extrabold" /></span> creator studio
      </h1>
      <p className="max-w-2xl text-sm sm:text-base md:text-xl mt-6 sm:mt-8 text-gray-600 font-sans leading-relaxed">
        <strong className="font-extrabold text-gray-950">MixCertificate</strong> is a bulk certificate generation and verification system. From designing personalized templates to verification and delivery, you can streamline the entire lifecycle of certificates using <strong className="font-extrabold text-gray-950">MixCertificate</strong>.
      </p>
    </div>
  );
};

export const ProductCard = ({
  product,
  translate,
}: {
  product: {
    title: string;
    link: string;
    thumbnail: string;
  };
  translate: MotionValue<number>;
  key?: string;
}) => {
  return (
    <motion.div
      style={{
        x: translate,
      }}
      key={product.title}
      className="group/product h-64 md:h-96 w-[18rem] md:w-[30rem] relative shrink-0 overflow-hidden rounded-2xl shadow-md border border-gray-100"
    >
      <div className="block h-full w-full relative">
        <img
          src={product.thumbnail}
          height="600"
          width="600"
          className="object-cover object-center absolute h-full w-full inset-0"
          referrerPolicy="no-referrer"
          alt={product.title}
        />
      </div>
      <div className="absolute inset-0 h-full w-full bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>
      <h2 className="absolute bottom-6 left-6 text-white font-semibold text-lg md:text-xl tracking-tight">
        {product.title}
      </h2>
    </motion.div>
  );
};
