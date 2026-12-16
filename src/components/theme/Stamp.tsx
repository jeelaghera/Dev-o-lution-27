/** Static round "Devolution '27" badge. Place inside a `relative` box; it sits on its top-left corner. */
export function Stamp() {
  return (
    <svg
      viewBox="0 0 160 160"
      aria-hidden
      className="pointer-events-none absolute -left-3 -top-5 size-24 max-sm:hidden sm:-left-2 sm:-top-6 sm:size-28 lg:size-32"
    >
      <circle cx="80" cy="80" r="78" fill="#ea4335" stroke="#000" strokeWidth="3" />
      <circle cx="80" cy="80" r="44" fill="#0c0d12" stroke="#000" strokeWidth="3" />
      <path id="stamp-ring" d="M80 80m-57 0a57 57 0 1 1 114 0a57 57 0 1 1-114 0" fill="none" transform="rotate(20 80 80)" />
      <text fill="#000" fontSize="15" fontWeight="700">
        <textPath href="#stamp-ring" textLength="350">
          Devolution ✦ Gandhinagar ✦
        </textPath>
      </text>
      <text x="80" y="93" textAnchor="middle" fill="#fbbc05" fontSize="38" fontWeight="700">
        ’27
      </text>
    </svg>
  );
}
