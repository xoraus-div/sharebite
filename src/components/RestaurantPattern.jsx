const s = "#c8bdb5";
const c = { stroke: s, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };

const ForkKnife = () => (
  <g {...c} strokeWidth="1.4">
    <line x1="-5" y1="-12" x2="-5" y2="12" />
    <path d="M-8,-12 C-8,-5 -2,-5 -2,-12" />
    <line x1="4" y1="-12" x2="4" y2="12" />
    <path d="M2,-12 L2,-2 Q4,2 7,-2 L7,-12" />
  </g>
);
const WineGlass = () => (
  <g {...c} strokeWidth="1.4">
    <path d="M-7,-10 Q-9,0 0,5 Q9,0 7,-10 Z" />
    <line x1="0" y1="5" x2="0" y2="12" />
    <line x1="-5" y1="12" x2="5" y2="12" />
  </g>
);
const CoffeeCup = () => (
  <g {...c} strokeWidth="1.4">
    <path d="M-8,-6 L-8,5 Q-8,9 0,9 Q8,9 8,5 L8,-6 Z" />
    <path d="M8,0 Q13,0 13,4 Q13,8 8,7" />
    <line x1="-6" y1="11" x2="6" y2="11" />
  </g>
);
const Cloche = () => (
  <g {...c} strokeWidth="1.4">
    <path d="M-13,4 Q-13,-10 0,-10 Q13,-10 13,4 Z" />
    <line x1="-14" y1="4" x2="14" y2="4" />
    <line x1="-14" y1="7" x2="14" y2="7" />
    <line x1="0" y1="-10" x2="0" y2="-13" />
    <circle cx="0" cy="-14.5" r="1.8" fill={s} stroke="none" />
  </g>
);
const Pizza = () => (
  <g {...c} strokeWidth="1.4">
    <path d="M0,-12 L11,7 L-11,7 Z" />
    <path d="M-11,7 Q0,11 11,7" />
    <circle cx="0" cy="-3" r="1.8" fill={s} stroke="none" />
    <circle cx="-4" cy="3" r="1.4" fill={s} stroke="none" />
    <circle cx="4" cy="3" r="1.4" fill={s} stroke="none" />
  </g>
);
const Burger = () => (
  <g {...c} strokeWidth="1.4">
    <path d="M-11,-3 Q-11,-11 0,-11 Q11,-11 11,-3 Z" />
    <line x1="-12" y1="-3" x2="12" y2="-3" />
    <line x1="-12" y1="1" x2="12" y2="1" />
    <line x1="-12" y1="5" x2="12" y2="5" />
    <path d="M-11,5 L-11,8 Q0,12 11,8 L11,5" />
  </g>
);
const Cocktail = () => (
  <g {...c} strokeWidth="1.4">
    <path d="M-9,-9 L9,-9 L2,4 L-2,4 Z" />
    <line x1="0" y1="4" x2="0" y2="12" />
    <line x1="-5" y1="12" x2="5" y2="12" />
    <circle cx="7" cy="-5" r="2.5" />
  </g>
);
const Plate = () => (
  <g {...c} strokeWidth="1.4">
    <circle cx="0" cy="0" r="12" />
    <circle cx="0" cy="0" r="8" />
    <circle cx="0" cy="0" r="3" />
  </g>
);
const Spoon = () => (
  <g {...c} strokeWidth="1.3">
    <ellipse cx="0" cy="-9" rx="4.5" ry="6" />
    <line x1="0" y1="-3" x2="0" y2="12" />
  </g>
);
const Bell = () => (
  <g {...c} strokeWidth="1.4">
    <path d="M0,-11 Q9,-11 9,-2 L9,7 L-9,7 L-9,-2 Q-9,-11 0,-11 Z" />
    <line x1="-11" y1="7" x2="11" y2="7" />
    <path d="M-2,9 Q0,13 2,9" />
    <circle cx="0" cy="-13" r="1.8" />
  </g>
);
const Bottle = () => (
  <g {...c} strokeWidth="1.4">
    <path d="M-4,-14 L-4,-7 Q-10,0 -10,9 Q-10,14 0,14 Q10,14 10,9 Q10,0 4,-7 L4,-14 Z" />
    <line x1="-4" y1="-14" x2="4" y2="-14" />
    <line x1="-2" y1="-16" x2="2" y2="-16" />
    <line x1="-7" y1="3" x2="7" y2="3" />
  </g>
);
const Cupcake = () => (
  <g {...c} strokeWidth="1.4">
    <path d="M-9,-1 Q-11,-10 0,-10 Q11,-10 9,-1 Z" />
    <path d="M-9,-1 L-10,9 L10,9 L9,-1 Z" />
    <line x1="-6" y1="3" x2="-6" y2="9" />
    <line x1="0" y1="3" x2="0" y2="9" />
    <line x1="6" y1="3" x2="6" y2="9" />
    <line x1="0" y1="-10" x2="0" y2="-14" />
    <circle cx="0" cy="-15.5" r="1.5" fill={s} stroke="none" />
  </g>
);
const SushiRoll = () => (
  <g {...c} strokeWidth="1.4">
    <circle cx="0" cy="0" r="11" />
    <circle cx="0" cy="0" r="6" />
    <circle cx="0" cy="0" r="2" fill={s} stroke="none" />
  </g>
);
const Teapot = () => (
  <g {...c} strokeWidth="1.4">
    <path d="M-9,7 Q-9,-7 0,-7 Q9,-7 9,7 Z" />
    <ellipse cx="0" cy="7" rx="10" ry="3.5" />
    <path d="M9,0 Q16,0 16,4 Q16,9 9,7" />
    <path d="M-2,-7 Q-2,-12 0,-12 Q2,-12 2,-7" />
  </g>
);
const Receipt = () => (
  <g {...c} strokeWidth="1.3">
    <path d="M-8,-12 L8,-12 L8,12 L5,9 L2.5,12 L0,9 L-2.5,12 L-5,9 L-8,12 Z" />
    <line x1="-4" y1="-7" x2="4" y2="-7" />
    <line x1="-4" y1="-2" x2="4" y2="-2" />
    <line x1="-4" y1="3" x2="1" y2="3" />
  </g>
);
const Star = () => (
  <g {...c} strokeWidth="1.3">
    <polygon points="0,-9 2.6,-3.5 9,-2.8 4.5,1.8 5.6,8.5 0,5.5 -5.6,8.5 -4.5,1.8 -9,-2.8 -2.6,-3.5" />
  </g>
);
const CreditCard = () => (
  <g {...c} strokeWidth="1.3">
    <rect x="-14" y="-8" width="28" height="16" rx="3" />
    <line x1="-14" y1="-2" x2="14" y2="-2" />
    <rect x="-10" y="2" width="7" height="4" rx="1" />
    <circle cx="9" cy="4" r="2" />
  </g>
);
const Chopsticks = () => (
  <g {...c} strokeWidth="1.3">
    <line x1="-4" y1="-13" x2="1" y2="13" />
    <line x1="4" y1="-13" x2="-1" y2="13" />
  </g>
);
const Bowl = () => (
  <g {...c} strokeWidth="1.4">
    <path d="M-12,0 Q-12,11 0,11 Q12,11 12,0 Z" />
    <line x1="-13" y1="0" x2="13" y2="0" />
    <line x1="-7" y1="13" x2="7" y2="13" />
  </g>
);
const Candle = () => (
  <g {...c} strokeWidth="1.3">
    <rect x="-4.5" y="-7" width="9" height="16" rx="2" />
    <line x1="0" y1="-7" x2="0" y2="-11" />
    <path d="M-2,-11 Q0,-15 2,-11" />
    <line x1="-7" y1="9" x2="7" y2="9" />
  </g>
);
const PepperShaker = () => (
  <g {...c} strokeWidth="1.3">
    <path d="M-5,12 Q-8,3 -3,-5 Q0,-10 3,-5 Q8,3 5,12 Z" />
    <line x1="-5" y1="12" x2="5" y2="12" />
    <circle cx="0" cy="-12" r="3" />
    <circle cx="-1.5" cy="1" r="1.1" fill={s} stroke="none" />
    <circle cx="1.5" cy="5" r="1.1" fill={s} stroke="none" />
    <circle cx="-0.5" cy="9" r="1.1" fill={s} stroke="none" />
  </g>
);
const WaiterHat = () => (
  <g {...c} strokeWidth="1.4">
    <path d="M-13,4 Q-9,-9 0,-9 Q9,-9 13,4 Z" />
    <line x1="-15" y1="4" x2="15" y2="4" />
    <line x1="-15" y1="8" x2="15" y2="8" />
  </g>
);
const Lemon = () => (
  <g {...c} strokeWidth="1.3">
    <ellipse cx="0" cy="0" rx="7" ry="10" />
    <path d="M0,-10 Q3.5,-13 4.5,-10" />
    <line x1="-4" y1="0" x2="4" y2="0" />
    <line x1="0" y1="-5" x2="0" y2="5" />
  </g>
);
const IceCream = () => (
  <g {...c} strokeWidth="1.4">
    <path d="M-7,-2 L0,13 L7,-2 Z" />
    <circle cx="0" cy="-8" r="7" />
    <path d="M-7,-2 Q-3,-6 0,-2 Q3,-6 7,-2" />
  </g>
);
const Croissant = () => (
  <g {...c} strokeWidth="1.4">
    <path d="M-11,5 Q-7,-9 0,-7 Q7,-9 11,5 Q5,1 0,3 Q-5,1 -11,5 Z" />
    <path d="M-9,3 Q-5,-3 0,-1" />
    <path d="M9,3 Q5,-3 0,-1" />
  </g>
);
const Thermometer = () => (
  <g {...c} strokeWidth="1.3">
    <rect x="-2.5" y="-13" width="5" height="18" rx="2.5" />
    <circle cx="0" cy="7" r="4.5" />
    <line x1="2.5" y1="-7" x2="5.5" y2="-7" />
    <line x1="2.5" y1="-2" x2="5.5" y2="-2" />
    <line x1="2.5" y1="3" x2="5.5" y2="3" />
  </g>
);
const Tray = () => (
  <g {...c} strokeWidth="1.4">
    <ellipse cx="0" cy="-3" rx="15" ry="4.5" />
    <line x1="-15" y1="-3" x2="-15" y2="4" />
    <line x1="15" y1="-3" x2="15" y2="4" />
    <path d="M-15,4 Q0,9 15,4" />
  </g>
);
const Napkin = () => (
  <g {...c} strokeWidth="1.3">
    <path d="M-9,-9 L9,-9 L9,9 L0,5 L-9,9 Z" />
    <line x1="-9" y1="-9" x2="0" y2="5" />
    <line x1="9" y1="-9" x2="0" y2="5" />
  </g>
);
const MusicNote = () => (
  <g {...c} strokeWidth="1.3">
    <line x1="0" y1="-12" x2="0" y2="4" />
    <line x1="7" y1="-9" x2="7" y2="7" />
    <line x1="0" y1="-12" x2="7" y2="-9" />
    <ellipse cx="-2.5" cy="5.5" rx="3.5" ry="2.5" transform="rotate(-20,-2.5,5.5)" />
    <ellipse cx="4.5" cy="8.5" rx="3.5" ry="2.5" transform="rotate(-20,4.5,8.5)" />
  </g>
);
const Heart = () => (
  <g {...c} strokeWidth="1.3">
    <path d="M0,8 Q-12,-2 -8,-10 Q-4,-16 0,-8 Q4,-16 8,-10 Q12,-2 0,8 Z" />
  </g>
);
const Tag = () => (
  <g {...c} strokeWidth="1.3">
    <path d="M-8,-12 L6,-12 L12,0 L6,12 L-8,12 Z" />
    <circle cx="-3" cy="-6" r="2" />
  </g>
);
const Flame = () => (
  <g {...c} strokeWidth="1.3">
    <path d="M0,12 Q-10,4 -6,-4 Q-4,-10 0,-6 Q-2,-14 4,-12 Q10,-6 6,2 Q10,-2 8,6 Q6,12 0,12 Z" />
  </g>
);
const Leaf = () => (
  <g {...c} strokeWidth="1.3">
    <path d="M0,10 Q-12,-2 -4,-12 Q4,-14 8,-4 Q12,4 0,10 Z" />
    <line x1="0" y1="10" x2="-2" y2="-4" />
  </g>
);
const Diamond = () => (
  <g {...c} strokeWidth="1.3">
    <path d="M0,-10 L10,0 L0,10 L-10,0 Z" />
    <line x1="-10" y1="0" x2="10" y2="0" />
    <line x1="-5" y1="-5" x2="5" y2="-5" />
  </g>
);
const Sparkle = () => (
  <g {...c} strokeWidth="1.2">
    <line x1="0" y1="-9" x2="0" y2="9" />
    <line x1="-9" y1="0" x2="9" y2="0" />
    <line x1="-6" y1="-6" x2="6" y2="6" />
    <line x1="6" y1="-6" x2="-6" y2="6" />
  </g>
);

// [Component, cx, cy, scale, rotation, opacity]
const icons = [
  [ForkKnife,    16, 18, 0.85, -8,  0.27],
  [WineGlass,    46, 16, 0.75,  5,  0.22],
  [CoffeeCup,    76, 20, 0.80, -4,  0.24],
  [Cloche,      110, 18, 0.90,  6,  0.26],
  [Pizza,       144, 16, 0.75, -6,  0.22],
  [Burger,      176, 20, 0.85,  4,  0.25],
  [Cocktail,    208, 16, 0.75, -5,  0.22],
  [Star,        232, 20, 0.70, 12,  0.20],
  [Plate,        18, 52, 0.80,  3,  0.23],
  [Spoon,        46, 48, 0.75, 10,  0.20],
  [Bell,         76, 54, 0.85, -7,  0.24],
  [Bottle,      108, 52, 0.90,  5,  0.26],
  [Cupcake,     140, 50, 0.75, -4,  0.22],
  [SushiRoll,   170, 54, 0.80,  0,  0.23],
  [Teapot,      202, 52, 0.85, -6,  0.24],
  [Heart,       230, 50, 0.70,  8,  0.20],
  [Receipt,      16, 86, 0.75,  6,  0.20],
  [CreditCard,   52, 88, 0.80, -5,  0.23],
  [Chopsticks,   84, 84, 0.75,  8,  0.20],
  [Bowl,        114, 88, 0.85, -4,  0.24],
  [Candle,      146, 84, 0.75,  6,  0.20],
  [PepperShaker,176, 88, 0.80, -8,  0.22],
  [WaiterHat,   210, 86, 0.85,  4,  0.24],
  [MusicNote,   234, 84, 0.70, -6,  0.20],
  [Lemon,        16,120, 0.75, -6,  0.20],
  [IceCream,     46,122, 0.80, -4,  0.23],
  [Croissant,    78,120, 0.85,  6,  0.24],
  [Thermometer, 110,122, 0.75, -5,  0.20],
  [Tray,        144,120, 0.85,  5,  0.24],
  [Napkin,      178,122, 0.75, -4,  0.20],
  [ForkKnife,   208,120, 0.80,  8,  0.22],
  [Tag,         234,122, 0.70,  5,  0.20],
  [Flame,        16,154, 0.75,  4,  0.20],
  [Leaf,         44,152, 0.75, -8,  0.20],
  [Diamond,      72,156, 0.70,  6,  0.20],
  [Sparkle,     100,152, 0.65,  0,  0.18],
  [WineGlass,   128,154, 0.75, -5,  0.22],
  [Pizza,       156,152, 0.80,  7,  0.23],
  [Burger,      188,156, 0.75, -4,  0.22],
  [SushiRoll,   218,152, 0.75,  3,  0.22],
  [Teapot,       16,188, 0.80, -5,  0.23],
  [Cupcake,      48,190, 0.75,  6,  0.20],
  [Bell,         78,186, 0.80, -4,  0.23],
  [Cloche,      112,190, 0.85,  5,  0.25],
  [CoffeeCup,   146,186, 0.75, -6,  0.20],
  [Cocktail,    176,190, 0.80,  4,  0.22],
  [Receipt,     206,186, 0.75, -5,  0.20],
  [Star,        232,190, 0.70,  9,  0.20],
];

const dots = [
  [32,34],[62,30],[92,36],[126,32],[158,34],[192,30],[220,36],
  [32,68],[62,70],[96,66],[130,70],[162,66],[194,70],[222,66],
  [34,104],[66,102],[98,106],[132,102],[164,106],[196,102],[224,106],
  [32,136],[64,138],[96,134],[130,138],[162,134],[194,138],[222,134],
  [30,170],[62,168],[92,172],[124,168],[158,172],[202,168],[228,172],
  [30,208],[62,206],[94,210],[128,206],[162,210],[196,206],[226,210],
];

export default function RestaurantPattern() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }}>
      <defs>
        <pattern id="rp" x="0" y="0" width="240" height="210" patternUnits="userSpaceOnUse">
          {icons.map(([Icon, x, y, scale, rot, op], i) => (
            <g key={i} transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`} opacity={op}>
              <Icon />
            </g>
          ))}
          {dots.map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={i % 5 === 0 ? 1.8 : 1.1} fill={s} opacity="0.18" />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#rp)" />
    </svg>
  );
}
