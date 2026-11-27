export default function SortingIllustration() {
  return (
    <svg className="sorting-illustration" viewBox="0 0 440 300" role="img" aria-label="Ilustrasi tiga wadah untuk memilah sampah">
      <rect x="14" y="12" width="412" height="276" fill="#f3f0e3" />
      <path d="M38 252H402" stroke="#627366" strokeWidth="2" />
      <path d="M53 45h76M53 54h46" stroke="#9eaa8e" strokeWidth="2" />
      <text x="53" y="36" fill="#425b4c" fontFamily="sans-serif" fontSize="9" fontWeight="700" letterSpacing="1.5">PILAH DENGAN BIJAK</text>
      <g className="plant-sway">
        <path d="M326 87c13-23 32-32 52-28M334 91c15-7 27-8 39-6" fill="none" stroke="#50775e" strokeWidth="2" strokeLinecap="round" />
        <path d="M349 83c-10-13-8-24 2-31 13 9 14 19 2 31M365 79c-1-15 5-24 17-26 5 15 0 24-17 26" fill="#b9c982" stroke="#50775e" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M346 91v35" stroke="#50775e" strokeWidth="2" />
      </g>
      <g transform="rotate(-8 105 145)">
        <path d="M91 96h25v12l7 8v42a4 4 0 0 1-4 4H88a4 4 0 0 1-4-4v-42l7-8z" fill="#b5d7ca" stroke="#3c6856" strokeWidth="2" />
        <path d="M91 96h25M85 128h37" stroke="#3c6856" strokeWidth="2" />
        <path d="M103 136v17m-7-8 7-9 7 9" fill="none" stroke="#3c6856" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="m193 111 33-14 16 37-34 14zM215 106l34-10 12 38-35 10z" fill="#fffdf5" stroke="#9b7a56" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M216 116h26m-23 8h26" stroke="#c6a579" strokeWidth="1.5" />
      <path d="M316 107h27v10l5 5v34h-37v-34l5-5z" fill="#e6b18c" stroke="#8f5c43" strokeWidth="2" />
      <path d="M316 117h27m-21 17h15" stroke="#8f5c43" strokeWidth="2" />
      <g>
        <path d="M57 159h92l-7 79H64z" fill="#d9e3ad" stroke="#425b4c" strokeWidth="2" />
        <path d="M53 153h100v11H53z" fill="#c6d391" stroke="#425b4c" strokeWidth="2" />
        <path d="M73 174v47m20-47v47m20-47v47m18-47v47" stroke="#a9bb7c" strokeWidth="2" />
        <text x="103" y="234" fill="#344c3e" textAnchor="middle" fontFamily="sans-serif" fontSize="8" fontWeight="700" letterSpacing="1">PLASTIK</text>
      </g>
      <g>
        <path d="M174 159h92l-7 79h-78z" fill="#e5cda9" stroke="#425b4c" strokeWidth="2" />
        <path d="M170 153h100v11H170z" fill="#d4b88e" stroke="#425b4c" strokeWidth="2" />
        <path d="M190 174v47m20-47v47m20-47v47m18-47v47" stroke="#c2a277" strokeWidth="2" />
        <text x="220" y="234" fill="#344c3e" textAnchor="middle" fontFamily="sans-serif" fontSize="8" fontWeight="700" letterSpacing="1">KERTAS</text>
      </g>
      <g>
        <path d="M291 159h92l-7 79h-78z" fill="#d4dfd1" stroke="#425b4c" strokeWidth="2" />
        <path d="M287 153h100v11H287z" fill="#bfcebd" stroke="#425b4c" strokeWidth="2" />
        <path d="M307 174v47m20-47v47m20-47v47m18-47v47" stroke="#9aad9e" strokeWidth="2" />
        <text x="337" y="234" fill="#344c3e" textAnchor="middle" fontFamily="sans-serif" fontSize="8" fontWeight="700" letterSpacing="1">KEMASAN</text>
      </g>
      <circle cx="385" cy="57" r="3" fill="#d46f4e" />
      <path d="M390 68h16m-8-8v16" stroke="#d46f4e" strokeWidth="1.5" />
    </svg>
  );
}
