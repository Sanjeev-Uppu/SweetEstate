import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Check, MessageCircle, Sparkles } from "lucide-react";
import logo from "@/assets/logo/logo.png";
import heroImg from "@/assets/logo/heroImg.png";

/* ----------------------------------------------------------------------- */
/*  Static content                                                          */
/* ----------------------------------------------------------------------- */

const FEATURES = [
  "Pure Ghee",
  "Fresh Everyday",
  "Wedding Specials",
  "Custom Packaging",
] as const;

const STATS = [
  { value: "15+", label: "Years" },
  { value: "100+", label: "Varieties" },
  { value: "10K+", label: "Happy Customers" },
  { value: "100%", label: "Pure Ghee" },
] as const;

/* ----------------------------------------------------------------------- */
/*  Motion variants                                                         */
/* ----------------------------------------------------------------------- */

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 },
  },
};

/* ----------------------------------------------------------------------- */
/*  Component                                                               */
/* ----------------------------------------------------------------------- */

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#FBF6EC]">
      {/* ------------------------------------------------------------- */}
      {/* Layered luxury background                                     */}
      {/* ------------------------------------------------------------- */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* base cream */}
        <div className="absolute inset-0 bg-[#FBF6EC]" />

        {/* gold glow — top left */}
        <div
          className="absolute -left-32 -top-40 h-[34rem] w-[34rem] rounded-full opacity-50 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(201,162,39,0.35) 0%, rgba(201,162,39,0) 70%)",
          }}
        />

        {/* maroon blur — bottom right */}
        <div
          className="absolute -bottom-48 -right-24 h-[36rem] w-[36rem] rounded-full opacity-40 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle, rgba(91,10,20,0.28) 0%, rgba(91,10,20,0) 70%)",
          }}
        />

        {/* soft amber glow center-right, behind hero image */}
        <div
          className="absolute right-[8%] top-1/3 h-[26rem] w-[26rem] -translate-y-1/2 rounded-full opacity-60 blur-[100px]"
          style={{
            background:
              "radial-gradient(circle, rgba(245,200,90,0.35) 0%, rgba(245,200,90,0) 70%)",
          }}
        />

        {/* tiny decorative dot grid */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgb(91,10,20) 1px, transparent 0)",
            backgroundSize: "30px 30px",
          }}
        />

        {/* subtle grain texture */}
        <svg className="absolute inset-0 h-full w-full opacity-[0.035] mix-blend-multiply">
          <filter id="grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="2"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* Content grid                                                   */}
      {/* ------------------------------------------------------------- */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.08fr_1fr] lg:gap-12 lg:px-10 lg:py-28"
      >
        {/* --------------------------------------------------------- */}
        {/* LEFT — copy column                                        */}
        {/* --------------------------------------------------------- */}
        <div className="flex flex-col items-start">
          {/* logo */}
          <motion.img
            variants={fadeUp}
            src={logo}
            alt="Sweet Estate Logo"
            className="mb-7 h-16 w-16 object-contain lg:h-[4.5rem] lg:w-[4.5rem]"
          />

          {/* premium badge */}
          <motion.div
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C9A227]/40 bg-white/50 px-4 py-1.5 shadow-sm backdrop-blur-sm"
          >
            <Sparkles size={14} className="text-[#9C7A1E]" />
            <span className="font-serif text-xs uppercase tracking-[0.3em] text-[#9C7A1E]">
              Since 2011
            </span>
          </motion.div>

          {/* brand name */}
          <motion.p
            variants={fadeUp}
            className="font-serif text-sm uppercase tracking-[0.5em] text-[#9C7A1E]"
          >
            Sweet Estate
          </motion.p>

          {/* headline */}
          <motion.h1
            variants={fadeUp}
            className="mt-4 max-w-2xl font-serif text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-[#5B0A14] sm:text-6xl lg:text-[4rem]"
          >
            Pioneers of Live Ghee Bobbatlu
            <span className="block text-[#9C7A1E]">A Tradition of Freshness!!</span>
            <span className="block text-[#333332]">Since 2011</span>
          </motion.h1>

          {/* description */}
          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-lg text-base leading-relaxed text-[#2A1810]/70 sm:text-lg"
          >
            Authentic Andhra sweets handcrafted with pure ghee, traditional
            recipes and premium ingredients for every celebration.
          </motion.p>

          {/* feature chips */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap gap-3"
          >
            {FEATURES.map((feature) => (
              <span
                key={feature}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#5B0A14]/10 bg-white/60 px-4 py-2 text-sm font-medium text-[#5B0A14] shadow-sm backdrop-blur-sm transition-colors duration-300 hover:border-[#C9A227]/50 hover:bg-white"
              >
                <Check size={14} className="text-[#9C7A1E]" />
                {feature}
              </span>
            ))}
          </motion.div>

          {/* statistics */}
          <motion.div
            variants={fadeUp}
            className="mt-10 grid w-full max-w-lg grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
          >
            {STATS.map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="rounded-2xl border border-[#5B0A14]/10 bg-white/55 px-3 py-4 text-center shadow-sm backdrop-blur-sm"
              >
                <div className="font-serif text-2xl font-semibold text-[#5B0A14] sm:text-[1.75rem]">
                  {stat.value}
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.15em] text-[#2A1810]/55 sm:text-xs">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="mt-11 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/all-items"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#5B0A14] px-8 py-4 text-sm font-medium text-[#FBF6EC] shadow-[0_8px_30px_-8px_rgba(91,10,20,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_38px_-8px_rgba(91,10,20,0.65)]"
            >
              <span
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                aria-hidden
              />
              <span className="relative">Explore Menu</span>
              <ArrowRight
                size={18}
                className="relative transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full border border-[#C9A227]/50 bg-white/40 px-8 py-4 text-sm font-medium text-[#5B0A14] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A227] hover:bg-[#5B0A14] hover:text-[#FBF6EC] hover:shadow-[0_14px_38px_-8px_rgba(91,10,20,0.35)]"
            >
              <MessageCircle size={17} />
              Contact Us
            </Link>
          </motion.div>
        </div>

        {/* --------------------------------------------------------- */}
        {/* RIGHT — hero image centerpiece                            */}
        {/* --------------------------------------------------------- */}
        <motion.div
          variants={imageReveal}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          {/* ambient floating gold glow behind frame */}
          <div
            className="pointer-events-none absolute -inset-10 -z-10 rounded-[3rem] opacity-70 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(201,162,39,0.3) 0%, rgba(201,162,39,0) 70%)",
            }}
          />

          {/* floating animation wrapper */}
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.015 }}
            className="group relative"
          >
            {/* glass + gold border frame */}
            <div className="relative overflow-hidden rounded-[2.25rem] border border-[#C9A227]/40 bg-white/20 p-2 shadow-[0_30px_80px_-20px_rgba(91,10,20,0.35)] backdrop-blur-xl sm:rounded-[2.75rem] sm:p-3">
              {/* inner glass sheen */}
              <div className="pointer-events-none absolute inset-0 z-10 rounded-[2.25rem] bg-gradient-to-br from-white/30 via-transparent to-transparent sm:rounded-[2.75rem]" />

              <div className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem]">
                <img
                  src={heroImg}
                  alt="Sweet Estate Premium Bobbatlu Collection"
                  loading="eager"
                  fetchPriority="high"
                  width={640}
                  height={780}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                />

                {/* subtle bottom reflection / gradient */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#5B0A14]/30 via-transparent to-transparent" />
              </div>
            </div>

            {/* gold seal badge — overlapping corner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: -8 }}
              transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -left-6 -top-6 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#C9A227]/50 bg-[#5B0A14]/95 text-center shadow-[0_12px_30px_-8px_rgba(91,10,20,0.55)] backdrop-blur-sm sm:h-28 sm:w-28"
            >
              <span className="font-serif text-lg font-semibold text-[#FBF6EC] sm:text-xl">
                Est.
              </span>
              <span className="font-serif text-xl font-semibold text-[#C9A227] sm:text-2xl">
                2011
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}