"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Globe, MessageSquare, Search, Tag } from "lucide-react";
import { HERO_STAGE_PRESETS } from "@/data/content";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
const STAGE_LAYOUTS = {
    shop: {
        browser: { x: 0, y: 0 },
        search: { x: -6, y: 10 },
        chat: { x: 8, y: -4 },
        ad: { x: 0, y: 6 },
    },
    news: {
        browser: { x: 6, y: -4 },
        search: { x: 2, y: 12 },
        chat: { x: -4, y: 4 },
        ad: { x: -6, y: -6 },
    },
    clinic: {
        browser: { x: -4, y: 4 },
        search: { x: 8, y: -4 },
        chat: { x: 4, y: 8 },
        ad: { x: -6, y: 0 },
    },
    startup: {
        browser: { x: 4, y: -4 },
        search: { x: -6, y: 4 },
        chat: { x: 8, y: 4 },
        ad: { x: -2, y: 8 },
    },
};
export function BusinessStage() {
    const [activeId, setActiveId] = useState("shop");
    const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
    const prefersReducedMotion = useReducedMotion();
    const preset = HERO_STAGE_PRESETS.find((item) => item.id === activeId) ??
        HERO_STAGE_PRESETS[0];
    const offsets = STAGE_LAYOUTS[preset.id];
    function handlePointerMove(event) {
        if (prefersReducedMotion || event.pointerType !== "mouse")
            return;
        const rect = event.currentTarget.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        setTilt({
            rx: Number((-py * 4.5).toFixed(2)),
            ry: Number((px * 5.5).toFixed(2)),
        });
    }
    function resetTilt() {
        setTilt({ rx: 0, ry: 0 });
    }
    return (<div className="relative w-full">
      {/* Segmented business-type switch */}
      <Tabs value={activeId} onValueChange={setActiveId}>
        <TabsList
          aria-label="Preview business stage by business type"
          className="mb-4 self-start"
        >
          {HERO_STAGE_PRESETS.map((item) => (
            <TabsTrigger
              key={item.id}
              value={item.id}
              className="data-[state=active]:[clip-path:polygon(0_0,calc(100%-7px)_0,100%_12px,100%_100%,0_100%)]"
            >
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Isometric CSS stage framed by a clean 60-degree outer border */}
      <div className="bg-ink/12 p-px chamfer-tr-lg">
        <div onPointerMove={handlePointerMove} onPointerLeave={resetTilt} className="relative overflow-hidden bg-frost/90 p-4 sm:p-6 chamfer-tr-lg">
          {/* Crisp 60-degree folded light facet */}
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 top-0 h-full w-64 opacity-30" style={{
            background: `linear-gradient(120deg, ${preset.accentHex}33, #941BFF22, #FF9E5222)`,
            clipPath: "polygon(38% 0, 100% 0, 62% 100%, 0 100%)",
        }}/>

          {/* Threading 60-degree spectrum ribbon behind the planes */}
          <svg viewBox="0 0 480 340" className="pointer-events-none absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="stage-ribbon" x1="0" y1="20" x2="480" y2="320" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0EF3F8"/>
                <stop offset="30%" stopColor="#337EF2"/>
                <stop offset="62%" stopColor="#941BFF"/>
                <stop offset="85%" stopColor="#FE517C"/>
                <stop offset="100%" stopColor="#FF9E52"/>
              </linearGradient>
            </defs>
            {prefersReducedMotion ? (<path d="M -20 64 L 180 64 L 285 245 L 495 245" stroke="url(#stage-ribbon)" strokeWidth="12" strokeOpacity="0.34" strokeLinejoin="miter"/>) : (<motion.path initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }} d="M -20 64 L 180 64 L 285 245 L 495 245" stroke="url(#stage-ribbon)" strokeWidth="12" strokeOpacity="0.4" strokeLinejoin="miter"/>)}
          </svg>

          <div className="relative z-10 transition-transform duration-300 ease-out" style={prefersReducedMotion
            ? undefined
            : {
                transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12 sm:gap-4 items-stretch">
              {/* Plane 1: Browser window */}
              <motion.div animate={prefersReducedMotion
            ? undefined
            : { x: offsets.browser.x, y: offsets.browser.y }} transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }} className="sm:col-span-7 folded-plane p-4 bg-paper shadow-md">
                <div className="flex items-center justify-between border-b border-ink/10 pb-2.5 mb-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <Globe className="h-3.5 w-3.5 shrink-0" style={{ color: preset.accentHex }} aria-hidden="true"/>
                    <span className="truncate text-xs font-medium text-ink">
                      {preset.browserPath}
                    </span>
                  </div>
                  <span className="h-2 w-6 shrink-0" style={{
            backgroundColor: preset.accentHex,
            clipPath: "polygon(0 0, 100% 0, 80% 100%, 0 100%)",
        }} aria-hidden="true"/>
                </div>

                <p className="font-display-wide text-sm font-semibold text-ink">
                  {preset.browserTitle}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-body">
                  {preset.browserHeadline}
                </p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-semibold text-ink" style={{
            backgroundColor: `${preset.accentHex}20`,
            borderLeft: `2px solid ${preset.accentHex}`,
        }}>
                    {preset.browserAction}
                  </span>
                  <span className="text-[11px] text-body/75">Mobile ready</span>
                </div>
              </motion.div>

              {/* Plane 2: Search listing */}
              <motion.div animate={prefersReducedMotion
            ? undefined
            : { x: offsets.search.x, y: offsets.search.y }} transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }} className="sm:col-span-5 folded-plane-glass p-3.5 shadow-md">
                <div className="flex items-center gap-1.5 border border-ink/10 bg-paper px-2.5 py-1.5 text-[11px] text-body mb-2.5">
                  <Search className="h-3 w-3 text-violet shrink-0" aria-hidden="true"/>
                  <span className="truncate">{preset.searchQuery}</span>
                </div>
                <p className="text-[11px] font-medium text-blue-ink truncate">
                  {preset.searchDomain}
                </p>
                <p className="mt-1 text-xs font-semibold text-ink leading-snug">
                  {preset.browserTitle}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-body">
                  {preset.searchSnippet}
                </p>
              </motion.div>

              {/* Plane 3: Chat enquiry */}
              <motion.div animate={prefersReducedMotion
            ? undefined
            : { x: offsets.chat.x, y: offsets.chat.y }} transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }} className="sm:col-span-6 folded-plane p-3.5 bg-paper shadow-md">
                <div className="flex items-center gap-2 text-[11px] font-semibold text-ink mb-1.5">
                  <MessageSquare className="h-3.5 w-3.5 text-blue shrink-0" aria-hidden="true"/>
                  <span>Direct chat enquiry · {preset.chatSender}</span>
                </div>
                <p className="border-l-2 border-cyan bg-mist px-2.5 py-2 text-xs text-ink leading-relaxed">
                  “{preset.chatMessage}”
                </p>
              </motion.div>

              {/* Plane 4: Ad slot / promotion (Solid #0D152D Ink for crisp contrast) */}
              <motion.div animate={prefersReducedMotion
            ? undefined
            : { x: offsets.ad.x, y: offsets.ad.y }} transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }} className="sm:col-span-6 folded-plane-navy p-3.5 text-white">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-orange">
                    <Tag className="h-3 w-3 shrink-0" aria-hidden="true"/>
                    <span>{preset.adTag}</span>
                  </span>
                  <span className="text-[10px] text-white/65">Illustrative</span>
                </div>
                <p className="text-xs font-semibold leading-snug text-white">
                  {preset.adText}
                </p>
                <div className="mt-3 h-1 w-full bg-spectrum" aria-hidden="true"/>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>);
}
