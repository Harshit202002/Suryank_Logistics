const paths = {
  truck: (
    <>
      <path d="M2 5h12v11H2zM14 9h4.5l3.5 3.5V16h-8" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="17.5" cy="18" r="2.5" />
      <path d="M8.5 18h6.5M2 12h12" />
    </>
  ),
  road: (
    <>
      <path d="M2 5h12v11H2zM14 9h4.5l3.5 3.5V16h-8" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="17.5" cy="18" r="2.5" />
      <path d="M8.5 18h6.5M2 12h12" />
    </>
  ),
  warehouse: (
    <>
      <path d="M3 10l9-6 9 6v10H3z" />
      <path d="M7 20v-7h10v7" />
      <path d="M10 13h4M10 16h4" />
    </>
  ),
  vendor: (
    <>
      <path d="M2 20V9l6 3V9l6 3V4h8v16H2z" />
      <path d="M17 8h2M17 12h2M17 16h2" />
    </>
  ),
  parcel: (
    <>
      <path d="M12 2l9 5-9 5-9-5 9-5z" />
      <path d="M3 7v10l9 5 9-5V7" />
      <path d="M12 12v10" />
      <path d="M7.5 4.5l9 5" />
    </>
  ),
};

export default function ServiceIcon({ name, className = 'h-10 w-10' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#063846"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name] || paths.truck}
    </svg>
  );
}
