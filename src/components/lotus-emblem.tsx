import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

// A single petal, tip pointing up, pivoted around (100, 140) so it can be
// rotated into a symmetric fan. Two sizes layer up for a fuller lotus.
const OUTER_PETAL = 'M100,140 C68,120 64,58 100,34 C136,58 132,120 100,140 Z';
const INNER_PETAL = 'M100,132 C82,118 78,82 100,60 C122,82 118,118 100,132 Z';

const OUTER_ANGLES = [-95, -70, -45, -22, 0, 22, 45, 70, 95];
const INNER_ANGLES = [-58, -30, 0, 30, 58];

export function LotusEmblem({ size = 220 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Defs>
        {/* Blue (base) -> gold-yellow (mid) -> pink (tip) on every petal. */}
        <LinearGradient id="lotusOuterGrad" x1="0" y1="1" x2="0" y2="0">
          <Stop offset="0" stopColor="#1e56a0" />
          <Stop offset="0.55" stopColor="#f2c869" />
          <Stop offset="1" stopColor="#f2708a" />
        </LinearGradient>
        <LinearGradient id="lotusInnerGrad" x1="0" y1="1" x2="0" y2="0">
          <Stop offset="0" stopColor="#2a6fdb" />
          <Stop offset="0.5" stopColor="#ffdc73" />
          <Stop offset="1" stopColor="#ff9fc2" />
        </LinearGradient>
      </Defs>

      {OUTER_ANGLES.map((angle) => (
        <Path
          key={`outer-${angle}`}
          d={OUTER_PETAL}
          fill="url(#lotusOuterGrad)"
          opacity={0.92}
          stroke="rgba(255,255,255,0.35)"
          strokeWidth={1}
          transform={`rotate(${angle} 100 140)`}
        />
      ))}

      {INNER_ANGLES.map((angle) => (
        <Path
          key={`inner-${angle}`}
          d={INNER_PETAL}
          fill="url(#lotusInnerGrad)"
          opacity={0.96}
          stroke="rgba(255,255,255,0.45)"
          strokeWidth={1}
          transform={`rotate(${angle} 100 140)`}
        />
      ))}

      <Circle cx={100} cy={130} r={11} fill="#f2c869" stroke="rgba(255,255,255,0.55)" strokeWidth={1.5} />
    </Svg>
  );
}
