type BloomSpec = [x: number, y: number, size: number, color: number, petals?: number];

const themes = [
  { branch: "#98713d", leaves: ["#668257", "#789064", "#527448", "#82956a"], flowers: ["#bb4050", "#f3d9b2", "#d48679"], center: "#d6a64d" },
  { branch: "#9d773e", leaves: ["#6d8657", "#879568", "#56774a", "#a0a873"], flowers: ["#df9a28", "#f1cf6e", "#f8e6b4"], center: "#a55735" },
  { branch: "#987b4c", leaves: ["#778b65", "#93a079", "#657c58", "#b0ad83"], flowers: ["#fff0d0", "#d8c79d", "#e9a79a"], center: "#bd8d46" },
  { branch: "#a67839", leaves: ["#648050", "#849463", "#4f7046", "#a7a66c"], flowers: ["#e5ae28", "#f4d36c", "#c94d3b"], center: "#9f552b" },
  { branch: "#997343", leaves: ["#657f55", "#8a966b", "#52744a", "#9ea879"], flowers: ["#d98642", "#f1d8a5", "#bd4650"], center: "#d5a345" },
  { branch: "#95754b", leaves: ["#6a835a", "#87956b", "#587449", "#a0a77a"], flowers: ["#c64c59", "#f2d4bb", "#f0b08e"], center: "#c4984a" },
  { branch: "#9a7946", leaves: ["#687f59", "#929870", "#567348", "#a9a47b"], flowers: ["#f5e5be", "#d3a84f", "#ac3d4d"], center: "#b87536" },
  { branch: "#97703b", leaves: ["#617a50", "#899465", "#4d7045", "#b0a36b"], flowers: ["#b73547", "#e8b447", "#f7dc9c"], center: "#d08f33" },
  { branch: "#a27c55", leaves: ["#788b66", "#9aa080", "#68805c", "#b7a78a"], flowers: ["#e8a5a2", "#f5ddcf", "#c96d79"], center: "#c99b65" },
];

const arrangements: BloomSpec[][] = [
  [[32, 50, 1.18, 0], [79, 96, .8, 1], [119, 142, .7, 2], [74, 844, .75, 1], [31, 914, 1.2, 2], [103, 890, .7, 0]],
  [[31, 48, 1.22, 0, 6], [76, 79, .86, 1], [124, 126, .94, 0], [157, 168, .62, 2], [38, 885, 1.18, 1, 6], [88, 915, .88, 0]],
  [[26, 53, .7, 0], [59, 72, .62, 0], [93, 105, .72, 1], [127, 140, .62, 2], [34, 892, .82, 0], [73, 916, .7, 1], [112, 876, .65, 2]],
  [[34, 51, 1.28, 0], [74, 92, 1.03, 1], [119, 135, .84, 0], [150, 166, .75, 2], [29, 908, .95, 1], [69, 880, 1.15, 0], [110, 907, .7, 2]],
  [[28, 56, .82, 1], [70, 82, .76, 0], [112, 119, 1.05, 2], [151, 158, .62, 1], [32, 879, .72, 2], [71, 911, 1.05, 0], [111, 887, .82, 1]],
  [[32, 49, 1.06, 0], [84, 99, .78, 2], [132, 143, .92, 1], [36, 907, 1.1, 2], [83, 876, .88, 0], [123, 909, .75, 1]],
  [[31, 51, .78, 0], [71, 90, 1.1, 1], [118, 132, .68, 2], [150, 158, .6, 0], [30, 891, .8, 1], [74, 916, 1.12, 0], [115, 884, .75, 2]],
  [[29, 47, 1.27, 0], [73, 85, .8, 1], [112, 119, 1, 0], [153, 157, .76, 2], [36, 905, .8, 1], [82, 878, 1.1, 0], [119, 908, .85, 2]],
  [[31, 52, .78, 1], [76, 85, .78, 0], [119, 123, .68, 2], [153, 159, .55, 1], [28, 912, 1.25, 0, 6], [73, 882, .8, 2], [112, 907, 1.03, 1]],
];

const leafSets = [
  [[31, 54, -35], [53, 68, 45], [76, 92, -38], [93, 113, 40], [111, 140, -35], [55, 102, -30], [73, 125, 42], [30, 902, -30], [50, 882, 42], [72, 853, -38], [93, 829, 38], [54, 922, -35], [75, 895, 40]],
  [[26, 56, -46], [51, 71, 35], [82, 94, -27], [106, 120, 48], [128, 145, -42], [43, 110, 40], [70, 132, -36], [26, 912, -42], [50, 890, 34], [76, 861, -30], [102, 836, 45], [57, 925, -32], [88, 900, 40]],
  [[36, 51, -28], [60, 76, 51], [88, 101, -46], [112, 125, 33], [138, 150, -35], [49, 112, -36], [79, 137, 47], [32, 896, -36], [59, 877, 47], [80, 850, -44], [104, 827, 34], [62, 920, -40], [91, 895, 48]],
];

function Blossom({ x, y, size, color, center, petals = 5 }: { x: number; y: number; size: number; color: string; center: string; petals?: number }) {
  const angles = Array.from({ length: petals }, (_, index) => index * (360 / petals));
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {angles.map((angle) => (
        <ellipse key={angle} cx="0" cy="-8" rx="4.4" ry="7.2" fill={color} stroke="#a65c45" strokeWidth=".65" transform={`rotate(${angle})`} />
      ))}
      <circle r="2.8" fill={center} />
    </g>
  );
}

function FloralSide({ mirror, variant }: { mirror?: boolean; variant: number }) {
  const theme = themes[variant % themes.length];
  const leafSet = leafSets[variant % leafSets.length];
  const arrangement = arrangements[variant % arrangements.length];
  const transform = mirror ? "translate(700 0) scale(-1 1)" : undefined;

  return (
    <g transform={transform}>
      <g fill="none" stroke={theme.branch} strokeWidth="2" strokeLinecap="round">
        <path d="M8 42 C40 45 61 57 78 80 C100 109 104 136 127 157 C145 174 162 181 185 183" />
        <path d="M8 84 C35 88 50 101 65 120 C78 136 86 153 103 165" />
        <path d="M0 894 C28 882 47 867 61 843 C75 818 82 800 100 783" />
        <path d="M0 935 C30 921 48 905 57 884" />
      </g>
      {leafSet.map(([x, y, angle], index) => (
        <path key={`leaf-${index}`} d="M0 0 C7 -12 21 -15 29 -5 C21 5 8 7 0 0Z" fill={theme.leaves[index % theme.leaves.length]} stroke="#557449" strokeWidth=".8" transform={`translate(${x} ${y}) rotate(${angle})`} />
      ))}
      {arrangement.map(([x, y, size, color, petals], index) => (
        <Blossom key={`bloom-${index}`} x={x} y={y} size={size} color={theme.flowers[color]} center={theme.center} petals={petals || (index % 3 === 0 ? 5 : 6)} />
      ))}
    </g>
  );
}

export default function FloralCardFrame({ variant = 0 }: { variant?: number }) {
  return (
    <svg className={`wedding-fold-floral-frame floral-variant-${variant % themes.length}`} viewBox="0 0 700 1000" preserveAspectRatio="none" aria-hidden="true">
      <FloralSide variant={variant} />
      <FloralSide variant={variant} mirror />
    </svg>
  );
}
