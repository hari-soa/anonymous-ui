import {
  LEAF_COLORS,
  LEAF_STYLE,
  SCENERY_STYLE,
  TREE_STYLE,
} from "../styles/sceneryStyles";

const LEAVES = [95, 88, 81, 93, 72, 60, 97, 45, 84, 30, 66, 90].map(
  (left, index) => ({
    left: `${left}%`,
    animationDelay: `${index * -1.7}s`,
    animationDuration: `${13 + (index % 5) * 2}s`,
  }),
);

const CANOPY = [
  [170, 40, 70, "#f5a05c"],
  [235, 90, 62, "#e2742f"],
  [110, 20, 55, "#f8b978"],
  [190, 130, 48, "#f5a05c"],
  [245, 25, 60, "#c75a1c"],
  [135, 85, 40, "#ee8c45"],
];

const Scenery = () => (
  <div className={SCENERY_STYLE} aria-hidden="true">
    <svg className={TREE_STYLE} viewBox="0 0 260 800" preserveAspectRatio="xMaxYMin meet">
      <path
        d="M262 2400H222V800C240 600 236 420 224 290C200 230 160 190 120 150L130 140C170 170 205 190 222 215C220 160 205 110 180 70L195 66C218 100 232 140 238 190L262 120Z"
        fill="#82482a"
      />
      {CANOPY.map(([x, y, radius, color]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={radius} fill={color} />
      ))}
    </svg>
    {LEAVES.map((style, index) => (
      <span
        key={index}
        className={`${LEAF_STYLE} ${LEAF_COLORS[index % LEAF_COLORS.length]}`}
        style={style}
      />
    ))}
  </div>
);

export default Scenery;
