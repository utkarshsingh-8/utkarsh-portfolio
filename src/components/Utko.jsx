import './utko.css';

export default function Utko({ busy = false }) {
  return (
    <svg className="utko" viewBox="0 0 52 78" aria-hidden="true" shapeRendering="crispEdges">
      <g fill="#282733" stroke="#0b0b11" strokeWidth="2.5">
        <path d="M12 58h28v11h-4v5H16v-5h-4z"/>
        <path fill="#13131d" d="M10 61h7v10h-7zm25 0h7v10h-7zM16 70h8v6h-8zm12 0h8v6h-8z"/>
        <path d="M25 26v-8h-5v-7h3V7h5V4h6v3h4v5h4" fill="none" strokeWidth="4"/>
        <path className="utko-tip" fill="#ff6149" d="M39 10h6v6h-6z"/>
        <path d="M8 25h36v3h3v29h-3v3H8v-3H5V28h3z"/>
        <path fill="#0e0e16" d="M10 31h32v23H10z"/>
      </g>
      <path fill="#656373" d="M9 26h32v2H9zM7 29h2v23H7zM22 63h8v3h-8z"/>
      <path fill="#9a88ff" d="M24 63h4v2h-4z"/>
      <g className={busy ? 'utko-thinking' : 'utko-word'} fill="#ff624b">
        <path d="M13 38h2v7h2v-7h2v9h-6zm7 0h6v2h-2v7h-2v-7h-2zm7 0h2v4h1v-2h1v-2h2v3h-1v3h1v3h-2v-2h-1v-1h-1v3h-2z"/>
        <path fillRule="evenodd" d="M34 38h6v9h-6zm2 2v5h2v-5z"/>
      </g>
    </svg>
  );
}
