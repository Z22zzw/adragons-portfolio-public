// Small line drawings for the case walkthroughs. All labels are rendered in HTML.
const signal = "var(--accent)";
const wash = "#e8e6dc";

const drawings = {
  message: <>
    <path d="M50 29h37a7 7 0 0 1 7 7v16a7 7 0 0 1-7 7h-1v8l-12-8H50z" fill={wash} stroke={signal} />
    <path d="M26 13h39a8 8 0 0 1 8 8v19a8 8 0 0 1-8 8H39L25 58V48a8 8 0 0 1-7-8V21a8 8 0 0 1 8-8z" />
    <path d="M31 27h28m-28 8h17" stroke={signal} />
  </>,
  map: <>
    <path d="M18 28l24-7 26 8 24-7v37l-24 7-26-8-24 7z" />
    <path d="M42 21v37l26 8V29z" fill={wash} />
    <path d="M27 52c8-26 30 10 46-14" fill="none" stroke={signal} strokeDasharray="3 5" />
    <path d="M73 40q-13-12-13-20a13 13 0 0 1 26 0q0 8-13 20z" fill={signal} stroke={signal} />
    <circle cx="73" cy="20" r="4" stroke="none" />
  </>,
  itinerary: <>
    <rect x="25" y="13" width="62" height="52" rx="2" />
    <path d="M31 13h50q6 0 6 6v7H25v-7q0-6 6-6z" fill={wash} />
    <path d="M40 8v10M72 8v10M48 38h24M48 53h17" />
    <path d="M38 35v18" stroke={signal} />
    <circle cx="38" cy="38" r="3" fill={signal} stroke={signal} />
    <circle cx="38" cy="53" r="3" stroke={signal} />
  </>,
  files: <>
    <rect x="24" y="13" width="44" height="50" rx="2" fill={wash} transform="rotate(-10 46 38)" />
    <path d="M39 16a5 5 0 0 1 5-5h26l13 13v36a5 5 0 0 1-5 5H44a5 5 0 0 1-5-5z" />
    <path d="M70 11v13h13" fill={wash} />
    <path d="M49 33h23m-23 9h23m-23 9h12" />
    <circle cx="76" cy="49" r="10" stroke={signal} fill={wash} fillOpacity=".6" />
    <path d="M83 56l11 10" stroke={signal} strokeWidth="2.5" />
  </>,
  check: <>
    <rect x="17" y="15" width="68" height="46" rx="2" />
    <path d="M17 27h68" />
    <path d="M26 21h.1m6 0h.1m6 0h.1" strokeWidth="2" />
    <path d="M29 38l6 5-6 5m12 0h11" fill="none" />
    <circle cx="79" cy="52" r="16" fill={signal} stroke={signal} />
    <path d="M72 52l5 5 10-11" stroke="white" fill="none" strokeWidth="2" />
  </>,
  edit: <>
    <rect x="24" y="11" width="49" height="55" rx="2" />
    <path d="M35 24h26m-26 8h17m-17 8h10" />
    <path d="M35 55h15" stroke={signal} />
    <path d="M59 56l3-12 24-24 9 9-24 24z" fill={wash} stroke={signal} />
    <path d="M62 44l9 9m9-27 9 9" stroke={signal} />
  </>,
  repeat: <>
    <path d="M56 28q-15-9-28-4v28q14-5 28 5 14-10 28-5V24q-14-5-28 4z" />
    <path d="M56 28v29q14-10 28-5V24q-14-5-28 4z" fill={wash} />
    <path d="M19 39A37 32 0 0 1 80 15m-11 0h11V5M93 39a37 32 0 0 1-61 24m11 0H32v10" fill="none" stroke={signal} />
  </>,
  compare: <>
    <rect x="12" y="11" width="52" height="42" rx="2" />
    <path d="M12 22h52M22 33h16m-16 8h9" />
    <rect x="48" y="26" width="52" height="40" rx="2" fill={wash} stroke={signal} />
    <path d="M48 36h52M57 46h15m-15 9h11" stroke={signal} />
    <circle cx="86" cy="50" r="6" fill={signal} stroke="none" />
  </>,
  currency: <>
    <circle cx="31" cy="39" r="18" />
    <circle cx="81" cy="39" r="18" fill={wash} stroke={signal} />
    <path d="M24 30l7 9 7-9m-7 9v10m-6-10h12m-12 5h12" fill="none" />
    <path d="M86 32c-13-5-15 5-5 7s7 11-5 7m5-18v22M37 14h36l-6-6m8 55H39l6 6" fill="none" stroke={signal} />
  </>,
  handoff: <>
    <g>
      <circle cx="23" cy="32" r="8" />
      <path d="M9 57q0-14 14-14t14 14z" />
    </g>
    <circle cx="89" cy="32" r="8" fill={wash} stroke={signal} />
    <path d="M75 57q0-14 14-14t14 14z" fill={wash} stroke={signal} />
    <path d="M31 17q24-18 48 0m-9 0h9l-1-9" fill="none" stroke={signal} />
    <rect x="46" y="32" width="20" height="27" rx="3" />
    <path d="M51 40h10m-10 6h8m-8 6h5" />
  </>,
  roles: <>
    <circle cx="29" cy="33" r="9" />
    <circle cx="83" cy="33" r="9" />
    <path d="M14 57q0-12 15-12t15 12zM68 57q0-12 15-12t15 12z" />
    <circle cx="56" cy="26" r="13" fill={wash} stroke={signal} />
    <path d="M33 63q0-19 23-19t23 19z" fill={wash} stroke={signal} />
  </>,
};

export type Drawing = keyof typeof drawings;

export default function Illustration({ name }: { name: Drawing }) {
  return (
    <svg aria-hidden="true" width="112" height="78" viewBox="0 0 112 78" fill="var(--paper)"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
      {drawings[name]}
    </svg>
  );
}
