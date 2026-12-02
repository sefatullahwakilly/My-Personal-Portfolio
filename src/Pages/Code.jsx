import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Code2,
  MonitorSmartphone,
  Layers3,
  Palette,
  MousePointer2,
  Sparkles,
  ExternalLink,
} from "lucide-react";

const services = [
  {
    id: "01",
    category: "DEVELOPMENT",
    title: "Web Development",
    description:
      "Turning ideas into modern, functional web experiences. Clean structure, thoughtful details, and interfaces built to work.",
    tags: ["HTML", "CSS", "JavaScript", "React"],
    icon: Code2,
    accent: "#E8B923",
  },
  {
    id: "02",
    category: "RESPONSIVE DESIGN",
    title: "Responsive Experiences",
    description:
      "One experience. Every screen. I build interfaces that adapt naturally to mobile, tablet, and desktop.",
    tags: ["Mobile First", "Tailwind CSS", "Accessibility"],
    icon: MonitorSmartphone,
    accent: "#B9D8C4",
  },
  {
    id: "03",
    category: "INTERFACE ENGINEERING",
    title: "React Development",
    description:
      "Interactive interfaces built with reusable components, organized architecture, and maintainable React code.",
    tags: ["React.js", "Components", "JavaScript"],
    icon: Layers3,
    accent: "#C9C2F0",
  },
  {
    id: "04",
    category: "DESIGN IMPLEMENTATION",
    title: "UI Implementation",
    description:
      "Bringing visual concepts to life with accurate spacing, typography, polished interactions, and attention to detail.",
    tags: ["UI Design", "Tailwind CSS", "Micro-interactions"],
    icon: Palette,
    accent: "#F0BDAF",
  },
];

function BrowserPreview() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/15 bg-[#242424] shadow-2xl">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#F17B70]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#E9C65A]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#79B88A]" />
        <div className="ml-3 flex-1 rounded-md bg-white/10 px-3 py-1 text-center text-[10px] text-white/40">
          yourwebsite.com
        </div>
      </div>

      <div className="p-5 sm:p-8">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold tracking-widest text-white">
            STUDIO<span className="text-[#E8B923]">.</span>
          </span>
          <div className="flex gap-3 text-[9px] text-white/50">
            <span>ABOUT</span>
            <span>WORK</span>
            <span>CONTACT</span>
          </div>
        </div>

        <div className="py-10 sm:py-14">
          <span className="text-[10px] tracking-widest text-[#E8B923]">
            DIGITAL EXPERIENCES
          </span>
          <h3 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-5xl">
            Ideas into
            <br />
            <span className="text-[#E8B923]">experiences.</span>
          </h3>
          <p className="mt-4 max-w-xs text-xs leading-6 text-white/45">
            Thoughtful design meets purposeful development.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#E8B923] px-4 py-2 text-[10px] font-bold text-black">
            EXPLORE PROJECTS <ArrowUpRight size={13} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ResponsivePreview() {
  return (
    <div className="flex min-h-[290px] items-center justify-center gap-3 overflow-hidden rounded-xl bg-[#E9E8E1] p-5">
      <div className="w-[43%] rounded-lg border-[5px] border-[#252525] bg-white p-2 shadow-xl transition-transform duration-500 hover:-translate-y-3">
        <div className="mb-3 h-1.5 w-10 rounded-full bg-gray-200" />
        <div className="h-20 rounded bg-[#E8B923] p-2">
          <div className="h-2 w-12 rounded bg-black" />
          <div className="mt-2 h-2 w-8 rounded bg-black/30" />
        </div>
        <div className="mt-2 h-2 w-full rounded bg-gray-200" />
        <div className="mt-1 h-2 w-3/4 rounded bg-gray-200" />
        <div className="mt-3 h-8 rounded bg-gray-100" />
      </div>
      <div className="w-[26%] rounded-xl border-[5px] border-[#252525] bg-white p-2 shadow-xl transition-transform duration-500 hover:translate-y-3">
        <div className="mx-auto mb-3 h-1 w-5 rounded-full bg-gray-300" />
        <div className="h-16 rounded bg-[#E8B923] p-2">
          <div className="h-2 w-8 rounded bg-black" />
          <div className="mt-2 h-2 w-5 rounded bg-black/30" />
        </div>
        <div className="mt-2 h-2 w-full rounded bg-gray-200" />
        <div className="mt-1 h-2 w-full rounded bg-gray-200" />
        <div className="mt-3 h-6 rounded bg-gray-100" />
      </div>
      <div className="hidden w-[20%] rounded-lg border-[5px] border-[#252525] bg-white p-2 shadow-xl sm:block">
        <div className="mb-3 h-1.5 w-8 rounded-full bg-gray-200" />
        <div className="h-16 rounded bg-[#E8B923]" />
        <div className="mt-2 h-2 w-full rounded bg-gray-200" />
        <div className="mt-1 h-2 w-3/4 rounded bg-gray-200" />
      </div>
    </div>
  );
}

function ReactPreview() {
  return (
    <div className="min-h-[290px] overflow-hidden rounded-xl bg-[#17191D] p-5 font-mono text-xs shadow-inner sm:p-7">
      <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
        <span className="text-white/60">App.jsx</span>
        <span className="text-[#8DD8B0]">● React</span>
      </div>
      <div className="space-y-3 leading-relaxed">
        <p className="text-[#C792EA]">import <span className="text-white">React</span> from <span className="text-[#C3E88D]">'react'</span>;</p>
        <p className="text-[#C792EA]">function <span className="text-[#82AAFF]">App</span>() {"{"}</p>
        <p className="pl-4 text-white/60">return (</p>
        <p className="pl-8 text-[#C3E88D]">&lt;Experience /&gt;</p>
        <p className="pl-4 text-white/60">);</p>
        <p className="text-[#C792EA]">{"}"}</p>
        <div className="mt-6 rounded-md border border-[#8DD8B0]/30 bg-[#8DD8B0]/10 p-3 text-[#8DD8B0]">
          <span className="mr-2">✓</span> Reusable components ready
        </div>
      </div>
    </div>
  );
}

function UIPreview() {
  return (
    <div className="min-h-[290px] rounded-xl bg-[#EAE7DF] p-5 sm:p-7">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs font-bold text-gray-800">DESIGN SYSTEM</span>
        <Palette size={17} className="text-gray-500" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <div className="mb-5 h-2 w-12 rounded bg-gray-200" />
          <div className="h-12 rounded bg-[#E8B923]" />
          <div className="mt-3 h-2 w-full rounded bg-gray-200" />
          <div className="mt-2 h-2 w-2/3 rounded bg-gray-200" />
        </div>
        <div className="space-y-3 rounded-lg bg-white p-4 shadow-sm">
          <span className="text-[10px] font-semibold text-gray-400">COLORS</span>
          <div className="flex gap-1.5">
            {["#E8B923", "#222222", "#EAE7DF", "#B9D8C4"].map((c) => (
              <div key={c} style={{ backgroundColor: c }} className="h-7 flex-1 rounded" />
            ))}
          </div>
          <span className="text-[10px] font-semibold text-gray-400">TYPOGRAPHY</span>
          <p className="text-xl font-bold text-gray-900">Aa Bb</p>
          <p className="text-[10px] text-gray-400">Modern · Clear · Simple</p>
        </div>
      </div>
      <div className="mt-3 rounded-lg bg-white p-3 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-gray-800">Interface preview</span>
          <ArrowUpRight size={15} />
        </div>
      </div>
    </div>
  );
}

const previews = [
  BrowserPreview,
  ResponsivePreview,
  ReactPreview,
  UIPreview,
];

export default function Services() {
  const [active, setActive] = useState(0);

  const service = services[active];
  const Preview = previews[active];
  const ActiveIcon = service.icon;

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F7F7F3] px-5 py-24 text-[#191919] sm:px-8 lg:px-16 lg:py-32"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 top-32 h-80 w-80 rounded-full bg-[#E8B923]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#D5A500]" />
              <span className="text-xs font-bold tracking-[0.25em] text-gray-500">
                WHAT I CAN DO
              </span>
            </div>

            <h2 className="text-5xl font-bold leading-[1.05] tracking-[-0.06em] sm:text-6xl lg:text-8xl">
              Beyond
              <br />
              <span className="text-[#B58A00]">the ordinary.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-gray-500 md:pb-2">
            I build digital experiences where thoughtful design meets
            functional development. Explore what we can create together.
          </p>
        </div>

        {/* Interactive Studio */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* Left: Service navigation */}
          <div>
            <div className="mb-5 flex items-center justify-between border-b border-gray-300 pb-4">
              <span className="text-[10px] font-bold tracking-[0.2em] text-gray-400">
                SELECT A SERVICE
              </span>
              <span className="text-xs text-gray-400">01 — 04</span>
            </div>

            <div className="space-y-0">
              {services.map((item, index) => {
                const Icon = item.icon;
                const selected = active === index;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    aria-pressed={selected}
                    className={`group w-full border-b border-gray-300 py-6 text-left transition-all duration-300 ${
                      selected ? "pl-3" : "pl-0 hover:pl-2"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`text-xs font-mono transition-colors ${
                          selected ? "text-[#B58A00]" : "text-gray-400"
                        }`}
                      >
                        {item.id}
                      </span>

                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <h3
                            className={`text-xl font-semibold tracking-tight transition-all duration-300 sm:text-2xl ${
                              selected
                                ? "text-black"
                                : "text-gray-400 group-hover:text-gray-700"
                            }`}
                          >
                            {item.title}
                          </h3>

                          <ArrowUpRight
                            size={20}
                            className={`shrink-0 transition-all duration-300 ${
                              selected
                                ? "translate-x-0 text-[#B58A00] opacity-100"
                                : "-translate-x-2 text-gray-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                            }`}
                          />
                        </div>

                        <div
                          className={`mt-2 overflow-hidden text-[10px] font-semibold tracking-[0.15em] text-[#B58A00] transition-all duration-300 ${
                            selected
                              ? "max-h-8 opacity-100"
                              : "max-h-0 opacity-0"
                          }`}
                        >
                          {item.category}
                        </div>
                      </div>
                    </div>

                    {/* Active progress line */}
                    <div className="mt-5 h-[2px] w-full overflow-hidden bg-gray-200">
                      <div
                        className={`h-full bg-[#E8B923] transition-all duration-500 ${
                          selected ? "w-full" : "w-0"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center gap-3 text-xs text-gray-400">
              <MousePointer2 size={15} />
              <span>Hover, click or use Tab to explore</span>
            </div>
          </div>

          {/* Right: Dynamic service preview */}
          <div
            className="relative flex flex-col"
            aria-live="polite"
            key={service.id}
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-[0.2em] text-gray-400">
                LIVE SERVICE PREVIEW
              </span>
              <span className="flex items-center gap-2 text-[10px] text-gray-500">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                INTERACTIVE
              </span>
            </div>

            {/* Preview */}
            <div className="animate-[fadeIn_400ms_ease-out]">
              <Preview />
            </div>

            {/* Dynamic description */}
            <div className="mt-8 animate-[fadeIn_400ms_ease-out]">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full"
                  style={{ backgroundColor: service.accent }}
                >
                  <ActiveIcon size={19} />
                </div>

                <span className="text-xs font-semibold tracking-widest text-gray-400">
                  SERVICE / {service.id}
                </span>
              </div>

              <h3 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                {service.title}
                <span className="text-[#D2A300]">.</span>
              </h3>

              <p className="mt-4 max-w-lg text-sm leading-7 text-gray-500">
                {service.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-gray-300 px-3 py-2 text-[10px] font-medium text-gray-600 transition-colors hover:border-[#D5A500] hover:bg-[#E8B923]/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 border-t border-gray-300 pt-10">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-widest text-gray-400">
                <Sparkles size={15} />
                HAVE AN IDEA?
              </div>

              <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Let's make it happen.
              </h3>
            </div>

            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-4 self-start rounded-full bg-[#E8B923] px-7 py-4 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-black hover:text-white sm:self-auto"
            >
              Start a conversation
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between text-[10px] font-medium tracking-widest text-gray-400">
          <span>SEFATULLAH WAKILLY</span>
          <span>BUILT WITH PURPOSE © 2026</span>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </section>
  );
}
