
import { SvgXml } from 'react-native-svg';

const logo = `
<svg xmlns="http://www.w3.org/2000/svg"
     viewBox="0 0 190 190">
  <rect x="8" y="8" width="174" height="174"
        rx="48" fill="#155B52"/>
  <defs>
    <clipPath id="capsule">
      <rect x="65" y="39" width="58" height="112" rx="29"/>
    </clipPath>
  </defs>
  <g transform="rotate(-38 94 94)">
    <rect x="65" y="39" width="58" height="112"
          rx="29" fill="#F7F5EA"/>
    <rect x="65" y="39" width="58" height="56"
          fill="#A8DCCB" clip-path="url(#capsule)"/>
    <path d="M65 95 H123" stroke="#155B52" stroke-width="3"/>
  </g>
  <path d="M131 55 Q151 94 131 133"
        fill="none" stroke="#A8DCCB"
        stroke-width="5" stroke-linecap="round"/>
  <path d="M145 69 Q159 94 145 119"
        fill="none" stroke="#F7F5EA"
        stroke-width="4" stroke-linecap="round"/>
  <circle cx="157" cy="94" r="4" fill="#F2B78F"/>
</svg>
`;

export default function RafiqLogo({ size = 150 }) {
  return <SvgXml xml={logo} width={size} height={size} />;
}
