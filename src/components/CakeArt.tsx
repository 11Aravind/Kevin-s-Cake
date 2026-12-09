import { useId, useMemo } from "react";
import type { CakeId } from "../data";

interface Props {
  variant: CakeId;
  title?: string;
  className?: string;
}

interface Palette {
  spongeDeep: string;
  spongeDark: string;
  sponge: string;
  spongeLight: string;
  crumb: string;
  cream: string;
  creamShadow: string;
  icing: string;
  icingShadow: string;
  topLight: string;
  berry: string;
  berryLight: string;
  leaf: string;
  gold: string;
  plate: string;
  shell: string;
  nut: string;
  rose: string;
  roseLight: string;
  roseDark: string;
}

const palettes: Record<CakeId, Palette> = {
  velvet: {
    spongeDeep: "#3b0c10",
    spongeDark: "#6d151c",
    sponge: "#a0242d",
    spongeLight: "#c94a4b",
    crumb: "#7d1a21",
    cream: "#f2e3ca",
    creamShadow: "#d8c0a0",
    icing: "#f7eddb",
    icingShadow: "#dfcbae",
    topLight: "#fdf6e9",
    berry: "#d6394b",
    berryLight: "#ef6570",
    leaf: "#6d8a50",
    gold: "#d9b478",
    plate: "#241813",
    shell: "#d9c9a5",
    nut: "#93a95a",
    rose: "#a66472",
    roseLight: "#c07d87",
    roseDark: "#834a58",
  },
  strawberry: {
    spongeDeep: "#4b2027",
    spongeDark: "#7f3d46",
    sponge: "#b86a74",
    spongeLight: "#dc949a",
    crumb: "#8e4b54",
    cream: "#f7e9dc",
    creamShadow: "#e2cbbc",
    icing: "#fbefe5",
    icingShadow: "#e7d0c4",
    topLight: "#fff7ef",
    berry: "#d83d52",
    berryLight: "#f06b7c",
    leaf: "#6d8a50",
    gold: "#d9b478",
    plate: "#251a19",
    shell: "#d9c9a5",
    nut: "#93a95a",
    rose: "#a66472",
    roseLight: "#c07d87",
    roseDark: "#834a58",
  },
  pistachio: {
    spongeDeep: "#24311c",
    spongeDark: "#45572f",
    sponge: "#70864a",
    spongeLight: "#9db06a",
    crumb: "#53673a",
    cream: "#f1e8d5",
    creamShadow: "#d9c8ac",
    icing: "#f4eedd",
    icingShadow: "#ddd0b6",
    topLight: "#fbf6e7",
    berry: "#c05a69",
    berryLight: "#df7f8b",
    leaf: "#78945a",
    gold: "#d9b478",
    plate: "#211e18",
    shell: "#d9c9a5",
    nut: "#93a95a",
    rose: "#a66472",
    roseLight: "#c07d87",
    roseDark: "#834a58",
  },
};

const DRIP_PATH =
  "M112 160 A88 20 0 0 1 288 160 L288 178 C283 179 285 199 276 200 C267 201 271 184 262 184 C253 184 255 208 246 208 C237 208 241 187 232 187 C223 187 225 201 216 201 C207 201 211 183 202 183 C193 183 195 204 186 204 C177 204 181 188 172 188 C163 188 165 197 156 197 C147 197 151 180 142 180 C133 180 135 191 126 191 C117 191 116 176 112 176 Z";

const TOP_SHINE =
  "M128 156 C160 146 240 146 272 156 C240 162 160 162 128 156 Z";

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeSpecks(seed: number) {
  const rand = mulberry32(seed);
  return Array.from({ length: 42 }, () => ({
    x: 118 + rand() * 164,
    y: 205 + rand() * 86,
    r: 0.6 + rand() * 1.9,
    o: 0.12 + rand() * 0.35,
  }));
}

function Dollop({
  x,
  y,
  scale = 1,
  cream,
  shadow,
}: {
  x: number;
  y: number;
  scale?: number;
  cream: string;
  shadow: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M-12 4 C-15 -4 -9 -13 0 -13 C9 -13 15 -4 12 4 C9 12 -9 12 -12 4Z"
        fill={shadow}
        opacity=".65"
        transform="translate(0 2)"
      />
      <path
        d="M-11 2 C-14 -5 -8 -12 0 -12 C8 -12 14 -5 11 2 C8 9 -8 9 -11 2Z"
        fill={cream}
      />
      <path
        d="M-7 -2 C-5 -7 2 -8 5 -4"
        stroke="#fff"
        strokeOpacity=".55"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

function Strawberry({
  x,
  y,
  scale = 1,
  rotate = 0,
  berry,
  light,
  leaf,
}: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  berry: string;
  light: string;
  leaf: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M0 16 C-7 12 -14 3 -14 -5 C-14 -14 14 -14 14 -5 C14 3 7 12 0 16Z"
        fill={berry}
      />
      <path
        d="M-12 -5 C-12 -12 12 -12 12 -5 C12 1 5 3 0 3 C-5 3 -12 1 -12 -5Z"
        fill={light}
        opacity=".36"
      />
      <path
        d="M0 -8 C-6 -17 -15 -14 -12 -8 C-8 -9 -4 -8 0 -8 C4 -8 8 -9 12 -8 C15 -14 6 -17 0 -8Z"
        fill={leaf}
      />
      <path d="M-5 -12 C-3 -16 3 -16 5 -12" stroke={leaf} strokeWidth="1.6" fill="none" />
      <g fill="#f7e4b6">
        <ellipse cx="-5.5" cy="1" rx=".9" ry="1.35" transform="rotate(-14 -5.5 1)" />
        <ellipse cx="1" cy="0" rx=".9" ry="1.35" />
        <ellipse cx="6.5" cy="2.5" rx=".9" ry="1.35" transform="rotate(16 6.5 2.5)" />
        <ellipse cx="-2" cy="6.5" rx=".9" ry="1.35" transform="rotate(-6 -2 6.5)" />
        <ellipse cx="3.5" cy="9" rx=".9" ry="1.35" transform="rotate(12 3.5 9)" />
        <ellipse cx="-7" cy="9" rx=".9" ry="1.35" transform="rotate(-18 -7 9)" />
      </g>
      <path
        d="M-9 -4 C-7 -7 -4 -8 -1 -8"
        stroke="#ff9aa2"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
        opacity=".6"
      />
    </g>
  );
}

function Pistachio({
  x,
  y,
  scale = 1,
  rotate = 0,
  shell,
  nut,
}: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  shell: string;
  nut: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <ellipse cx="0" cy="0" rx="11" ry="7" fill={shell} />
      <path d="M-11 0 C-8 7 8 7 11 0 C8 -7 -8 -7 -11 0Z" fill={`${shell}`} opacity=".7" />
      <path d="M-11 0 C-8 4.8 8 4.8 11 0 C8 -4.8 -8 -4.8 -11 0Z" fill="#b09c72" opacity=".55" />
      <ellipse cx="0" cy="0" rx="7" ry="4.4" fill={nut} />
      <path d="M-6 -1.5 C-3 -4 3 -4 6 -1.5" stroke="#c2d38d" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M-11 0 C-8 -6 8 -6 11 0" stroke="#f0e6cb" strokeWidth="1.2" fill="none" opacity=".8" />
    </g>
  );
}

function RosePetal({
  x,
  y,
  scale = 1,
  rotate = 0,
  rose,
  light,
  dark,
}: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  rose: string;
  light: string;
  dark: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 C-10 -14 10 -22 15 -7 C19 5 3 11 0 0Z" fill={rose} />
      <path d="M2 1 C-4 -8 8 -15 12 -6 C14 1 5 6 2 1Z" fill={light} opacity=".8" />
      <path d="M0 2 C-13 0 -12 14 -1 12 C9 10 8 3 0 2Z" fill={dark} />
      <path d="M-2 4 C-8 5 -8 9 -3 9" stroke={light} strokeWidth="1" opacity=".6" fill="none" />
    </g>
  );
}

function GoldFleck({
  x,
  y,
  scale = 1,
  rotate = 0,
  color,
}: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  color: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 L7 -3 L10 2 L4 5Z" fill={color} />
      <path d="M0 0 L4 5 L1 6 L-2 2Z" fill="#f8e3b8" opacity=".8" />
    </g>
  );
}

export default function CakeArt({ variant, title, className }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const p = palettes[variant];
  const specks = useMemo(
    () => makeSpecks(variant === "velvet" ? 11 : variant === "strawberry" ? 23 : 37),
    [variant],
  );
  const label =
    title ??
    (variant === "velvet"
      ? "Rouge Velvet layer cake"
      : variant === "strawberry"
        ? "Strawberry Cloud layer cake"
        : "Pistachio Bloom layer cake");

  const thinBand = (y: number) => (
    <path
      d={`M110 ${y} C150 ${y - 4} 250 ${y + 4} 290 ${y} L290 ${y + 5} C250 ${y + 9} 150 ${y + 1} 110 ${y + 5} Z`}
      fill={p.cream}
      opacity=".92"
    />
  );

  return (
    <svg
      className={className}
      viewBox="58 82 284 284"
      role="img"
      aria-label={label}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`${uid}-sponge`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={p.spongeDeep} />
          <stop offset="0.16" stopColor={p.spongeDark} />
          <stop offset="0.42" stopColor={p.spongeLight} />
          <stop offset="0.64" stopColor={p.sponge} />
          <stop offset="0.86" stopColor={p.spongeDark} />
          <stop offset="1" stopColor={p.spongeDeep} />
        </linearGradient>
        <linearGradient id={`${uid}-icing`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={p.icingShadow} />
          <stop offset="0.2" stopColor={p.icing} />
          <stop offset="0.46" stopColor={p.topLight} />
          <stop offset="0.72" stopColor={p.icing} />
          <stop offset="1" stopColor={p.icingShadow} />
        </linearGradient>
        <linearGradient id={`${uid}-top`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor={p.topLight} />
          <stop offset="0.55" stopColor={p.icing} />
          <stop offset="1" stopColor={p.icingShadow} />
        </linearGradient>
        <linearGradient id={`${uid}-plate`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#120c0a" />
          <stop offset="0.32" stopColor={p.plate} />
          <stop offset="0.55" stopColor="#3a2a22" />
          <stop offset="0.78" stopColor={p.plate} />
          <stop offset="1" stopColor="#100b09" />
        </linearGradient>
        <linearGradient id={`${uid}-stem`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#120c0a" />
          <stop offset="0.5" stopColor="#3b2a21" />
          <stop offset="1" stopColor="#120c0a" />
        </linearGradient>
        <linearGradient id={`${uid}-shine`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.3" stopColor="#ffffff" stopOpacity="0.42" />
          <stop offset="0.75" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-shade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000000" stopOpacity="0.55" />
          <stop offset="0.22" stopColor="#000000" stopOpacity="0" />
          <stop offset="0.72" stopColor="#000000" stopOpacity="0.05" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={`${uid}-bottom`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000000" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.3" />
        </linearGradient>
        <radialGradient id={`${uid}-halo`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0.03" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${uid}-clip`}>
          <path d="M112 160 A88 20 0 0 1 288 160 L288 286 A88 20 0 0 1 112 286 Z" />
        </clipPath>
        <filter id={`${uid}-blur`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <ellipse cx="200" cy="204" rx="150" ry="142" fill={`url(#${uid}-halo)`} />

      {/* soft floor shadow */}
      <ellipse
        cx="204"
        cy="358"
        rx="114"
        ry="13"
        fill="#000000"
        opacity=".55"
        filter={`url(#${uid}-blur)`}
      />

      {/* cake stand */}
      <path d="M190 318 L210 318 L220 348 L180 348 Z" fill={`url(#${uid}-stem)`} />
      <ellipse cx="200" cy="348" rx="38" ry="8" fill="#1a1210" stroke="#3a2a21" strokeWidth="1" />
      <ellipse cx="200" cy="347" rx="30" ry="5" fill="#000000" opacity=".4" />
      <ellipse cx="200" cy="318" rx="108" ry="17" fill={`url(#${uid}-plate)`} stroke={p.gold} strokeOpacity=".25" />
      <ellipse cx="200" cy="315" rx="95" ry="12" fill="none" stroke="#f5ead9" strokeOpacity=".07" />
      <ellipse cx="200" cy="306" rx="72" ry="10" fill="#000000" opacity=".4" filter={`url(#${uid}-blur)`} />

      {/* cake */}
      <path
        d="M112 160 A88 20 0 0 1 288 160 L288 286 A88 20 0 0 1 112 286 Z"
        fill={`url(#${uid}-sponge)`}
      />

      <g clipPath={`url(#${uid}-clip)`}>
        <rect x="100" y="150" width="200" height="160" fill={`url(#${uid}-sponge)`} />
        {[220, 247, 272].map((y) => (
          <g key={y}>{thinBand(y)}</g>
        ))}
        {variant === "strawberry" && (
          <g stroke={p.berry} strokeWidth="2.4" fill="none" opacity=".5" strokeLinecap="round">
            <path d="M118 216 C160 211 244 222 282 216" />
            <path d="M120 268 C165 263 238 275 280 268" />
          </g>
        )}
        {variant === "pistachio" && (
          <g>
            {specks.slice(0, 22).map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r + 0.5} fill={p.nut} opacity={s.o + 0.25} />
            ))}
          </g>
        )}
        <g fill={p.spongeDeep} opacity=".4">
          {specks.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} opacity={s.o} />
          ))}
        </g>
        <rect x="100" y="150" width="200" height="160" fill={`url(#${uid}-shade)`} />
        <rect
          x="126"
          y="160"
          width="17"
          height="126"
          fill={`url(#${uid}-shine)`}
          opacity=".5"
        />
        <rect x="100" y="260" width="200" height="50" fill={`url(#${uid}-bottom)`} />
      </g>

      {/* frosting drip */}
      <path d={DRIP_PATH} fill={`url(#${uid}-icing)`} />
      <path
        d="M143 187 C148 196 154 195 159 188 M197 193 C202 203 208 203 213 194 M234 185 C238 195 244 196 249 187"
        fill="none"
        stroke={p.icingShadow}
        strokeOpacity=".55"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* top face */}
      <ellipse cx="200" cy="160" rx="88" ry="20" fill={`url(#${uid}-top)`} />
      <ellipse
        cx="200"
        cy="160"
        rx="88"
        ry="20"
        fill="none"
        stroke={p.creamShadow}
        strokeWidth="1.6"
        strokeOpacity=".75"
      />
      <ellipse cx="200" cy="158" rx="74" ry="14" fill={p.icing} opacity=".45" />
      <path d={TOP_SHINE} fill="#ffffff" opacity=".18" />

      {variant === "strawberry" && (
        <path
          d="M120 166 C150 172 175 176 200 175 C228 174 258 170 281 164 L281 171 C270 186 262 188 256 178 C250 191 239 193 233 180 C227 196 215 198 209 184 C203 198 191 198 185 185 C179 198 167 197 162 183 C156 194 145 194 140 181 C134 191 125 189 120 179 Z"
          fill={p.berry}
          opacity=".22"
        />
      )}

      {/* decorations */}
      {variant === "velvet" && (
        <g>
          <Dollop x={160} y={145} scale={0.92} cream={p.icing} shadow={p.icingShadow} />
          <Dollop x={190} y={137} scale={1.02} cream={p.icing} shadow={p.icingShadow} />
          <Dollop x={218} y={146} scale={0.8} cream={p.icing} shadow={p.icingShadow} />
          <Strawberry
            x={249}
            y={130}
            scale={1}
            rotate={12}
            berry={p.berry}
            light={p.berryLight}
            leaf={p.leaf}
          />
          <GoldFleck x={229} y={115} color={p.gold} />
          <GoldFleck x={166} y={119} color={p.gold} scale={0.8} rotate={24} />
          <GoldFleck x={213} y={124} color={p.gold} scale={0.65} rotate={-18} />
          <g fill={p.spongeDeep} opacity=".55">
            <circle cx="180" cy="154" r="1.3" />
            <circle cx="203" cy="150" r="1.1" />
            <circle cx="228" cy="154" r="1.4" />
            <circle cx="148" cy="152" r="1" />
            <circle cx="252" cy="158" r="1.1" />
          </g>
          <g fill={p.crumb} opacity=".5">
            <circle cx="131" cy="301" r="2.2" />
            <circle cx="144" cy="307" r="1.4" />
            <circle cx="268" cy="303" r="1.8" />
            <circle cx="282" cy="296" r="1.2" />
          </g>
          <path
            d="M286 291 C296 281 305 282 309 291 C302 297 293 298 286 291Z"
            fill={p.leaf}
            opacity=".85"
          />
          <path d="M290 292 C297 290 303 291 307 293" stroke={p.leaf} strokeWidth="1.3" fill="none" opacity=".6" />
        </g>
      )}

      {variant === "strawberry" && (
        <g>
          <Strawberry
            x={157}
            y={138}
            scale={0.9}
            rotate={-14}
            berry={p.berry}
            light={p.berryLight}
            leaf={p.leaf}
          />
          <Strawberry
            x={198}
            y={130}
            scale={1.06}
            rotate={6}
            berry={p.berry}
            light={p.berryLight}
            leaf={p.leaf}
          />
          <Strawberry
            x={242}
            y={144}
            scale={0.8}
            rotate={20}
            berry={p.berry}
            light={p.berryLight}
            leaf={p.leaf}
          />
          <Dollop x={176} y={152} scale={0.72} cream={p.icing} shadow={p.icingShadow} />
          <Dollop x={222} y={154} scale={0.6} cream={p.icing} shadow={p.icingShadow} />
          <GoldFleck x={270} y={128} color={p.gold} scale={0.7} rotate={18} />
          <GoldFleck x={140} y={124} color={p.gold} scale={0.55} rotate={-12} />
          <g fill="#fff7ec">
            <circle cx="150" cy="160" r="1.2" opacity=".9" />
            <circle cx="183" cy="162" r="1" opacity=".7" />
            <circle cx="214" cy="158" r="1.4" opacity=".8" />
            <circle cx="255" cy="162" r="1" opacity=".65" />
            <circle cx="231" cy="166" r=".9" opacity=".55" />
          </g>
          <path
            d="M286 292 C296 280 307 283 310 292 C302 298 293 298 286 292Z"
            fill={p.leaf}
            opacity=".85"
          />
          <path d="M291 292 C298 289 304 290 308 294" stroke={p.leaf} strokeWidth="1.2" fill="none" opacity=".6" />
        </g>
      )}

      {variant === "pistachio" && (
        <g>
          <Pistachio x={157} y={145} scale={0.95} rotate={-16} shell={p.shell} nut={p.nut} />
          <Pistachio x={184} y={133} scale={0.85} rotate={12} shell={p.shell} nut={p.nut} />
          <Pistachio x={238} y={147} scale={0.78} rotate={28} shell={p.shell} nut={p.nut} />
          <RosePetal
            x={206}
            y={128}
            scale={0.95}
            rotate={-10}
            rose={p.rose}
            light={p.roseLight}
            dark={p.roseDark}
          />
          <RosePetal
            x={224}
            y={138}
            scale={0.7}
            rotate={32}
            rose={p.rose}
            light={p.roseLight}
            dark={p.roseDark}
          />
          <Dollop x={171} y={152} scale={0.62} cream={p.icing} shadow={p.icingShadow} />
          <GoldFleck x={220} y={120} color={p.gold} scale={0.75} rotate={-8} />
          <GoldFleck x={250} y={128} color={p.gold} scale={0.55} rotate={20} />
          <GoldFleck x={145} y={128} color={p.gold} scale={0.6} rotate={36} />
          <g fill={p.nut} opacity=".65">
            <circle cx="187" cy="160" r="1.2" />
            <circle cx="202" cy="164" r="1" />
            <circle cx="231" cy="158" r="1.3" />
            <circle cx="256" cy="163" r="1" />
          </g>
          <g fill={p.nut} opacity=".5">
            <circle cx="128" cy="300" r="1.8" />
            <circle cx="140" cy="306" r="1.2" />
            <circle cx="270" cy="302" r="1.6" />
            <circle cx="283" cy="295" r="1.1" />
          </g>
          <path
            d="M285 291 C295 279 307 282 310 291 C302 298 292 298 285 291Z"
            fill={p.leaf}
            opacity=".85"
          />
          <path d="M290 292 C297 288 304 290 308 294" stroke={p.leaf} strokeWidth="1.2" fill="none" opacity=".6" />
        </g>
      )}
    </svg>
  );
}
