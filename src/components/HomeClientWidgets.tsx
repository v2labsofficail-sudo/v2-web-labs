"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Code2, TrendingUp, Layers, Bot, PhoneCall, ChevronDown } from "lucide-react";

export function MouseTrackingAnimation() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const parent = container.parentElement || container;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const mouse = { x: -1000, y: -1000, active: false, motion: 0 };

    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      baseVx: number;
      baseVy: number;
      radius: number;
    }

    let nodes: Node[] = [];
    const connectionDist = 115;
    const spotlightRadius = 250;

    const getNodeCount = () => {
      if (typeof window !== "undefined") {
        if (window.innerWidth < 640) return 90;
        if (window.innerWidth < 1024) return 160;
      }
      return 260;
    };

    const initNodes = () => {
      nodes = [];
      const width = canvas.width;
      const height = canvas.height;
      if (width === 0 || height === 0) return;
      const activeNodeCount = getNodeCount();
      for (let i = 0; i < activeNodeCount; i++) {
        const vx = (Math.random() - 0.5) * 0.45;
        const vy = (Math.random() - 0.5) * 0.45;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx,
          vy,
          baseVx: vx,
          baseVy: vy,
          radius: Math.random() * 1.5 + 1.2,
        });
      }
    };

    const resizeCanvas = () => {
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      initNodes();
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
      mouse.motion = 1.0;
      container.style.setProperty("--mouse-x", `${mouse.x}px`);
      container.style.setProperty("--mouse-y", `${mouse.y}px`);
    };

    const onMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      mouse.active = false;
      mouse.motion = 0;
      container.style.setProperty("--mouse-x", `-1000px`);
      container.style.setProperty("--mouse-y", `-1000px`);
    };

    const isTouchDevice =
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0);

    window.addEventListener("resize", resizeCanvas);
    if (!isTouchDevice) {
      parent.addEventListener("mousemove", onMouseMove);
      parent.addEventListener("mouseleave", onMouseLeave);
    }

    resizeCanvas();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;

      if (mouse.active) {
        mouse.motion += (0 - mouse.motion) * 0.015;
      } else {
        mouse.motion = 0;
      }

      for (const node of nodes) {
        if (mouse.active) {
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < spotlightRadius && dist > 0) {
            let force = (spotlightRadius - dist) / spotlightRadius;
            if (dist < 50) force = -0.6 * (1 - dist / 50);
            const pullStrength = 0.025 * force * mouse.motion;
            node.vx += (dx / dist) * pullStrength;
            node.vy += (dy / dist) * pullStrength;
            const speed = Math.sqrt(node.vx * node.vx + node.vy * node.vy);
            if (speed > 1.2) {
              node.vx = (node.vx / speed) * 1.2;
              node.vy = (node.vy / speed) * 1.2;
            }
          } else {
            node.vx += (node.baseVx - node.vx) * 0.05;
            node.vy += (node.baseVy - node.vy) * 0.05;
          }
        } else {
          node.vx += (node.baseVx - node.vx) * 0.05;
          node.vy += (node.baseVy - node.vy) * 0.05;
        }

        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) {
          node.x = Math.max(0, Math.min(width, node.x));
          node.vx *= -1;
          node.baseVx *= -1;
        }
        if (node.y < 0 || node.y > height) {
          node.y = Math.max(0, Math.min(height, node.y));
          node.vy *= -1;
          node.baseVy *= -1;
        }
      }

      ctx.lineWidth = 0.85;
      const mouseDistances = nodes.map((node) => {
        if (!mouse.active) return { opacity: 0.28 };
        const dist = Math.sqrt((mouse.x - node.x) ** 2 + (mouse.y - node.y) ** 2);
        const boost = dist < spotlightRadius ? (1 - dist / spotlightRadius) * 0.57 * mouse.motion : 0;
        return { opacity: 0.28 + boost };
      });

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const sA = mouseDistances[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          if (Math.abs(dx) >= connectionDist) continue;
          const dy = a.y - b.y;
          if (Math.abs(dy) >= connectionDist) continue;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < connectionDist) {
            const sB = mouseDistances[j];
            const boost = Math.max(sA.opacity - 0.28, sB.opacity - 0.28);
            const alpha = (0.16 + boost * 0.35) * (1 - d / connectionDist);
            ctx.strokeStyle = `rgba(17, 97, 237, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = `rgba(17, 97, 237, ${mouseDistances[i].opacity})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      parent.removeEventListener("mousemove", onMouseMove);
      parent.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden bg-white/20"
      style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0, 0, 0, 0.015) 1px, transparent 0)",
        backgroundSize: "24px 24px",
      }}
    >
      <div
        className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
        style={{
          background:
            "radial-gradient(350px circle at var(--mouse-x, -1000px) var(--mouse-y, -1000px), rgba(17, 97, 237, 0.05) 0%, rgba(6, 182, 212, 0.02) 45%, transparent 75%)",
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
    </div>
  );
}

export function HeroFloatingPills() {
  return (
    <>
      <motion.div
        animate={{ y: [0, -8, 0], x: [0, 3, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        className="absolute top-[38%] -left-1 sm:-left-6 lg:-left-12 z-20"
      >
        <Link
          href="/services/web-platform"
          className="inline-flex items-center gap-1.5 bg-white hover:bg-neutral-100 text-neutral-950 text-[10px] sm:text-[11px] font-black tracking-tight px-3.5 sm:px-4 py-1.5 rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.35)] hover:scale-105 transition-all duration-200 cursor-pointer border border-black/10 whitespace-nowrap"
        >
          <Code2 className="w-3.5 h-3.5 text-[#0055DA] shrink-0" aria-hidden="true" />
          <span>Web Platforms</span>
        </Link>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0], x: [0, -3, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute top-[44%] -right-1 sm:-right-6 lg:-right-12 z-20"
      >
        <Link
          href="/services/digital-marketing"
          className="inline-flex items-center gap-1.5 bg-neutral-950 hover:bg-black text-white text-[10px] sm:text-[11px] font-bold tracking-tight px-3.5 sm:px-4 py-1.5 rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.35)] hover:scale-105 transition-all duration-200 cursor-pointer border border-white/30 whitespace-nowrap"
        >
          <TrendingUp className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
          <span>Technical SEO</span>
        </Link>
      </motion.div>

      <motion.div
        animate={{ y: [0, -7, 0], x: [0, -2, 0] }}
        transition={{ duration: 4.0, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="absolute top-[64%] -left-1 sm:-left-6 lg:-left-12 z-20"
      >
        <Link
          href="/services/erp-crm"
          className="inline-flex items-center gap-1.5 bg-white hover:bg-neutral-100 text-neutral-950 text-[10px] sm:text-[11px] font-black tracking-tight px-3.5 sm:px-4 py-1.5 rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.35)] hover:scale-105 transition-all duration-200 cursor-pointer border border-black/10 whitespace-nowrap"
        >
          <Layers className="w-3.5 h-3.5 text-[#0055DA] shrink-0" aria-hidden="true" />
          <span>Enterprise ERP &amp; CRM</span>
        </Link>
      </motion.div>

      <motion.div
        animate={{ y: [0, 7, 0], x: [0, 3, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="absolute top-[70%] -right-1 sm:-right-6 lg:-right-12 z-20"
      >
        <Link
          href="/services/ai-automation"
          className="inline-flex items-center gap-1.5 bg-neutral-950 hover:bg-black text-white text-[10px] sm:text-[11px] font-bold tracking-tight px-3.5 sm:px-4 py-1.5 rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.35)] hover:scale-105 transition-all duration-200 cursor-pointer border border-white/30 whitespace-nowrap"
        >
          <Bot className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
          <span>Autonomous AI Agents</span>
        </Link>
      </motion.div>

      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 1.0 }}
        className="absolute bottom-1 left-1/2 -translate-x-1/2 sm:left-2 sm:translate-x-0 z-20"
      >
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 bg-white hover:bg-neutral-100 text-neutral-950 text-[10px] sm:text-[11px] font-black tracking-tight px-4 py-1.5 rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.4)] hover:scale-105 transition-all duration-200 cursor-pointer border-2 border-black whitespace-nowrap"
        >
          <PhoneCall className="w-3.5 h-3.5 text-[#0055DA] shrink-0" aria-hidden="true" />
          <span>Book a Discovery Call</span>
        </Link>
      </motion.div>
    </>
  );
}

export function AnimatedHubImage() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.2, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [35, 0]);

  return (
    <div ref={ref} className="relative w-full max-w-[500px] aspect-square rounded-[2rem] overflow-hidden shadow-xl border border-slate-200/60 bg-white">
      <motion.div style={{ scale, opacity, y }} className="w-full h-full relative">
        <Image
          src="/images/services/web-platform.jpg"
          alt="V2 Labs Global engineering workspace in Mumbai"
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 500px"
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}

export function AnimatedLaptopImage() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [8, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [-8, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.2, 1]);

  return (
    <div
      ref={ref}
      className="w-full aspect-[3/2] relative perspective-1000 max-w-[540px] lg:max-w-[580px] mx-auto rounded-2xl sm:rounded-[2rem] overflow-hidden shadow-2xl border border-slate-200/80 bg-slate-100 group"
    >
      <motion.div
        style={{ rotateX, rotateY, y, opacity }}
        className="w-full h-full relative transition-transform duration-700 ease-out hover:scale-[1.02]"
      >
        <Image
          src="/images/engineering-impact.webp"
          alt="V2 Labs Global software engineering collaboration"
          fill
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 540px, 580px"
          className="object-cover object-center"
        />
      </motion.div>
    </div>
  );
}

const DOMINANCE_CARDS = [
  {
    title: "Web Development",
    badge: "Build & Scale",
    subtitle: "Custom Architecture",
    desc: "Fast Next.js and React platforms with clean API integrations and responsive UI design.",
    image: "/images/services/web-platform.jpg",
    alt: "Custom web platform development by V2 Labs Global",
  },
  {
    title: "SEO & Marketing",
    badge: "Search Authority",
    subtitle: "Digital Marketing",
    desc: "Technical SEO, structured data, and organic content growth built for search visibility.",
    image: "/images/services/digital-marketing.jpg",
    alt: "Technical SEO and organic growth analytics",
  },
  {
    title: "Video Editing",
    badge: "Cinematic Stories",
    subtitle: "High-Impact Reels",
    desc: "Short-form video production and post-production narratives for social and ad campaigns.",
    image: "/images/services/video-motion.jpg",
    alt: "Video editing and motion graphics production",
  },
  {
    title: "Paid Advertising",
    badge: "ROI Maximization",
    subtitle: "Google & Meta Ads",
    desc: "Conversion-tracked ad campaigns focused on qualified business leads and lower acquisition cost.",
    image: "/images/hero-cards/banner-meta-advertising-clean.png",
    alt: "Meta and Google performance advertising campaigns",
  },
  {
    title: "Brand Identity",
    badge: "Visual Soul",
    subtitle: "Graphic Design",
    desc: "Consistent design systems, logos, and product interfaces that build immediate market trust.",
    image: "/ui_ux_tools_showcase.png",
    alt: "UI UX and brand identity design system",
  },
] as const;

export function DigitalDominanceShowcase() {
  const [activeDominance, setActiveDominance] = React.useState<number | null>(0);

  return (
    <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[550px] w-full font-poppins">
      {DOMINANCE_CARDS.map((card, idx) => {
        const isActive = activeDominance === idx;
        return (
          <div
            key={card.title}
            onClick={() => setActiveDominance(isActive ? null : idx)}
            className={`group relative transition-all duration-700 ease-in-out overflow-hidden rounded-[2.5rem] border border-slate-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.06)] cursor-pointer w-full lg:w-auto ${
              isActive
                ? "h-[320px] lg:flex-[5] lg:h-full ring-2 ring-[#0055DA]/50"
                : "h-[110px] lg:flex-1 lg:h-full hover:border-[#0055DA]/40"
            }`}
          >
            <Image
              src={card.image}
              alt={card.alt}
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 40vw"
              className={`object-cover transition-all duration-700 ${
                isActive ? "grayscale-0 scale-105" : "grayscale lg:group-hover:grayscale-0 lg:group-hover:scale-110"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />

            <div
              className={`absolute bottom-6 left-1/2 -translate-x-1/2 lg:rotate-[-90deg] lg:origin-left lg:left-12 lg:bottom-12 whitespace-nowrap transition-all duration-500 ${
                isActive ? "opacity-0 invisible" : "opacity-100 visible"
              } lg:group-hover:opacity-0 lg:group-hover:invisible`}
            >
              <p className="text-lg lg:text-xl font-bold uppercase tracking-widest text-white font-Outfit drop-shadow">
                {card.title}
              </p>
            </div>

            <div
              className={`absolute inset-0 p-8 flex flex-col justify-end transition-all duration-500 ${
                isActive ? "opacity-100 visible" : "opacity-0 invisible"
              } lg:group-hover:opacity-100 lg:group-hover:visible lg:group-hover:delay-100`}
            >
              <span className="text-[#38BDF8] font-black text-[10px] uppercase tracking-[0.3em] mb-2 drop-shadow">
                {card.badge}
              </span>
              <p className="text-2xl font-bold text-white mb-3 font-Outfit drop-shadow">
                {card.subtitle}
              </p>
              <p className="text-white !text-white text-sm max-w-xs drop-shadow font-normal" style={{ color: "#FFFFFF" }}>
                {card.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function HomeFaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  return (
    <div className="w-full flex flex-col gap-4">
      {items.map((faq, idx) => {
        const isOpen = openFaq === idx;
        return (
          <div
            key={faq.question}
            className={`rounded-2xl border p-4 sm:p-5 transition-all duration-300 relative overflow-hidden group ${
              isOpen
                ? "bg-white border-[#111111]/30 shadow-[0_15px_35px_rgba(17,97,237,0.06)] pl-7 sm:pl-8"
                : "bg-white border-black/[0.03] shadow-sm hover:border-[#111111]/20 hover:bg-white hover:shadow-[0_10px_25px_rgba(17,97,237,0.04)]"
            }`}
          >
            <span
              className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#0055DA] to-[#111111] transition-transform duration-300 origin-left ${
                isOpen ? "scale-x-100" : "scale-x-0"
              }`}
            />
            <button
              type="button"
              onClick={() => setOpenFaq(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between text-left cursor-pointer select-none group"
            >
              <h3 className="pr-4 font-bold text-slate-800 text-sm sm:text-base group-hover:text-[#111111] transition-colors duration-200">
                {faq.question}
              </h3>
              <span
                className={`flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-300 ${
                  isOpen
                    ? "bg-[#111111] text-white border-transparent"
                    : "bg-[#111111]/[0.05] text-[#111111] border-transparent group-hover:bg-[#111111] group-hover:text-white"
                }`}
              >
                <ChevronDown
                  className={`w-4 h-4 transform transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-xs sm:text-sm leading-relaxed text-[#111111] font-medium pt-3 pr-2 mt-3 border-t border-slate-100">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
