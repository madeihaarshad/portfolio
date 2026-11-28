import { useState } from "react";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { profile } from "../data/portfolio";

const HAIR = "#33211f";
const HAIR_LIGHT = "#5a3a35";
const SKIN = "#f3cfb0";
const SKIN_SHADE = "#e3b48f";
const BLAZER = "#2c3a63";
const BLAZER_DARK = "#223056";

function Portrait() {
  return (
    <svg viewBox="0 0 300 380" className="h-full w-full drop-shadow-xl">
      {/* pastel arch backdrop */}
      <path d="M20 380 V160 A130 130 0 0 1 280 160 V380 Z" fill="#d5e6e3" />
      <path d="M44 380 V164 A106 106 0 0 1 256 164 V380 Z" fill="#e8f1ef" />

      {/* back hair: slow sway */}
      <motion.g
        animate={{ rotate: [-0.8, 0.8, -0.8] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformBox: "view-box", transformOrigin: "150px 90px" }}
      >
        <path
          d="M92 150 C84 80 120 52 150 52 C182 52 216 80 208 150 C214 200 222 250 232 292 C200 302 186 272 184 230 L116 230 C114 272 100 302 68 292 C78 250 86 200 92 150 Z"
          fill={HAIR}
        />
      </motion.g>

      {/* neck */}
      <rect x="133" y="205" width="34" height="60" rx="10" fill={SKIN} />
      <path d="M133 214 Q150 236 167 214 L167 234 Q150 250 133 234 Z" fill={SKIN_SHADE} opacity="0.55" />

      {/* shoulders + blazer: breathing */}
      <motion.g
        animate={{ scaleY: [1, 1.012, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformBox: "view-box", transformOrigin: "150px 380px" }}
      >
        <path d="M30 380 C34 300 80 268 118 258 L182 258 C220 268 266 300 270 380 Z" fill={BLAZER} />
        {/* blouse */}
        <path d="M118 258 L150 322 L182 258 Z" fill="#f4f1e6" />
        {/* neckline skin */}
        <path d="M128 258 Q150 294 172 258 Z" fill={SKIN} />
        {/* necklace */}
        <path d="M128 258 Q150 296 172 258" fill="none" stroke="#a9b574" strokeWidth="1.6" />
        <circle cx="150" cy="277" r="2.6" fill="#a9b574" />
        {/* lapels */}
        <path d="M118 258 L150 322 L122 342 L100 290 Z" fill={BLAZER_DARK} />
        <path d="M182 258 L150 322 L178 342 L200 290 Z" fill={BLAZER_DARK} />
        <path d="M150 322 L150 380" stroke={BLAZER_DARK} strokeWidth="2" />
        <circle cx="150" cy="346" r="3" fill="#8f9a5b" />
      </motion.g>

      {/* head: gentle tilt */}
      <motion.g
        animate={{ rotate: [-1.2, 1.2, -1.2] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformBox: "view-box", transformOrigin: "150px 250px" }}
      >
        {/* ears + earrings */}
        <ellipse cx="98" cy="152" rx="5" ry="10" fill={SKIN} />
        <ellipse cx="202" cy="152" rx="5" ry="10" fill={SKIN} />
        <circle cx="98" cy="166" r="2.8" fill="#5fa8a0" />
        <circle cx="202" cy="166" r="2.8" fill="#5fa8a0" />

        {/* face */}
        <path
          d="M98 140 C98 95 125 80 150 80 C175 80 202 95 202 140 C202 185 180 218 150 218 C120 218 98 185 98 140 Z"
          fill={SKIN}
        />
        {/* soft cheek shading */}
        <ellipse cx="116" cy="178" rx="10" ry="6" fill="#e59a9a" opacity="0.25" />
        <ellipse cx="184" cy="178" rx="10" ry="6" fill="#e59a9a" opacity="0.25" />

        {/* eyebrows */}
        <path d="M114 134 Q128 126 143 132" fill="none" stroke={HAIR} strokeWidth="3" strokeLinecap="round" />
        <path d="M157 132 Q172 126 186 134" fill="none" stroke={HAIR} strokeWidth="3" strokeLinecap="round" />

        {/* eyes: blink */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.08, 1] }}
          transition={{ duration: 0.28, repeat: Infinity, repeatDelay: 3.2, times: [0, 0.4, 0.7, 1] }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <ellipse cx="129" cy="149" rx="9" ry="5.6" fill="#fff" />
          <ellipse cx="171" cy="149" rx="9" ry="5.6" fill="#fff" />
          <circle cx="129" cy="149" r="4.8" fill="#5b3b2a" />
          <circle cx="171" cy="149" r="4.8" fill="#5b3b2a" />
          <circle cx="129" cy="149" r="2.4" fill="#1a1110" />
          <circle cx="171" cy="149" r="2.4" fill="#1a1110" />
          <circle cx="130.8" cy="147.4" r="1.4" fill="#fff" />
          <circle cx="172.8" cy="147.4" r="1.4" fill="#fff" />
        </motion.g>
        {/* upper lids + lash flicks */}
        <path d="M119 149 Q129 140 139 149" fill="none" stroke="#2a1a18" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M161 149 Q171 140 181 149" fill="none" stroke="#2a1a18" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M119 149 L115 146.5" stroke="#2a1a18" strokeWidth="2" strokeLinecap="round" />
        <path d="M181 149 L185 146.5" stroke="#2a1a18" strokeWidth="2" strokeLinecap="round" />

        {/* nose */}
        <path d="M150 156 Q145 173 152 175" fill="none" stroke="#cf9f7b" strokeWidth="2" strokeLinecap="round" />

        {/* lips: soft smile */}
        <path
          d="M133 192 Q142 188 150 191 Q158 188 167 192 Q158 204 150 205 Q142 204 133 192 Z"
          fill="#b4535f"
        />
        <path d="M134 192 Q150 198 166 192" fill="none" stroke="#8e3a46" strokeWidth="1.4" strokeLinecap="round" />

        {/* front hair: side part + locks over shoulders */}
        <path
          d="M96 150 C90 92 118 66 152 66 C186 66 210 94 204 150 C198 118 182 96 158 92 C132 92 108 110 96 150 Z"
          fill={HAIR}
        />
        <path d="M104 100 Q130 74 170 80" fill="none" stroke={HAIR_LIGHT} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        <path
          d="M96 140 C84 190 80 240 70 292 C98 302 112 264 116 228 C104 210 98 180 96 140 Z"
          fill={HAIR}
        />
        <path
          d="M204 140 C216 190 220 240 230 292 C202 302 188 264 184 228 C196 210 202 180 204 140 Z"
          fill={HAIR}
        />
        <path d="M88 200 Q84 240 80 270" fill="none" stroke={HAIR_LIGHT} strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        <path d="M212 200 Q216 240 220 270" fill="none" stroke={HAIR_LIGHT} strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
      </motion.g>
    </svg>
  );
}

const chips = [
  { text: "</>", pos: "-left-2 top-14", style: "bg-blue-100 text-blue-600", delay: 0 },
  { text: "API", pos: "-right-3 top-28", style: "bg-emerald-100 text-emerald-700", delay: 0.6 },
  { text: "AI", pos: "left-0 bottom-32", style: "bg-violet-100 text-violet-600", delay: 1.1 },
  { text: "DB", pos: "-right-1 bottom-24", style: "bg-slate-200 text-slate-700", delay: 1.6 },
];

export default function Intro({ onEnter }) {
  const [rolling, setRolling] = useState(false);

  return (
    <motion.section
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-violet-50 px-6"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-100/80 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-violet-100/80 blur-2xl" />
      <div className="pointer-events-none absolute bottom-10 left-10 h-56 w-56 rounded-full bg-emerald-100/70 blur-2xl" />

      {/* portrait: floats, then rolls away on click */}
      <motion.div
        className="relative"
        animate={
          rolling
            ? { x: "120vw", rotate: 540, transition: { duration: 1.5, ease: "easeIn" } }
            : { x: 0, rotate: 0 }
        }
        onAnimationComplete={() => rolling && onEnter()}
      >
        <motion.div
          animate={rolling ? { y: 0 } : { y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: rolling ? 0 : Infinity, ease: "easeInOut" }}
          className="relative h-72 w-60 md:h-[26rem] md:w-80"
        >
          <Portrait />

          {chips.map((c) => (
            <motion.span
              key={c.text}
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: c.delay }}
              className={`absolute ${c.pos} rounded-xl px-3 py-1.5 text-xs font-bold shadow-md ${c.style}`}
            >
              {c.text}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      {/* text + button */}
      <motion.div
        className="relative mt-5 max-w-md text-center"
        animate={{ opacity: rolling ? 0 : 1, y: rolling ? 20 : 0 }}
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: rolling ? 0 : 0.3 }}
      >
        <p className="text-sm font-semibold text-slate-500">Hi, I’m</p>
        <h1 className="mt-1 bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-2 text-lg font-semibold text-slate-700">
          Backend &amp; Full-Stack Developer
        </p>
        <p className="mt-2 text-sm text-slate-500">
          I build reliable backends and polished web apps.
        </p>

        <button
          onClick={() => setRolling(true)}
          disabled={rolling}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-900 px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-violet-600 disabled:cursor-default"
        >
          View complete portfolio <FaArrowRight className="text-xs" />
        </button>
      </motion.div>
    </motion.section>
  );
}