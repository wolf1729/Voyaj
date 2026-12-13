// Line icons from the landing page design. All are decorative (aria-hidden)
// and take their colour from the text colour (currentColor).

function StrokeIcon({ size = 24, strokeWidth = 2, children, ...props }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

export function CheckIcon(props) {
  return (
    <StrokeIcon {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </StrokeIcon>
  );
}

export function MenuIcon(props) {
  return (
    <StrokeIcon {...props}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </StrokeIcon>
  );
}

export function CloseIcon(props) {
  return (
    <StrokeIcon {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </StrokeIcon>
  );
}

export function ArrowIcon(props) {
  return (
    <StrokeIcon {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </StrokeIcon>
  );
}

export function PlayIcon({ size = 18, ...props }) {
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export function PinIcon(props) {
  return (
    <StrokeIcon {...props}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </StrokeIcon>
  );
}

export function ReelIcon(props) {
  return (
    <StrokeIcon {...props}>
      <rect x="6" y="2.5" width="12" height="19" rx="2" />
      <path d="M10.5 9.5v5l4-2.5z" />
    </StrokeIcon>
  );
}

export function CalendarIcon(props) {
  return (
    <StrokeIcon {...props}>
      <rect x="3" y="4.5" width="18" height="16" rx="1.5" />
      <path d="M3 9h18M8 2.5v4M16 2.5v4M7 13h4M7 16.5h7" />
    </StrokeIcon>
  );
}

export function PeopleIcon(props) {
  return (
    <StrokeIcon {...props}>
      <circle cx="8" cy="8" r="3" />
      <circle cx="16.5" cy="9" r="2.5" />
      <path d="M2.5 19c.8-3.2 3-5 5.5-5s4.7 1.8 5.5 5M14 14.6c.8-.4 1.6-.6 2.5-.6 2.2 0 4 1.6 4.8 4.5" />
    </StrokeIcon>
  );
}

export function SparkIcon(props) {
  return (
    <StrokeIcon {...props}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
    </StrokeIcon>
  );
}

export function MapIcon(props) {
  return (
    <StrokeIcon {...props}>
      <path d="M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z" />
      <path d="M9 4v13.5M15 6.5V20" />
    </StrokeIcon>
  );
}

export function AddPersonIcon(props) {
  return (
    <StrokeIcon {...props}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c1-3.6 3.5-5.5 6.5-5.5s5.5 1.9 6.5 5.5M18 8v6M15 11h6" />
    </StrokeIcon>
  );
}

export function GlobeIcon(props) {
  return (
    <StrokeIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </StrokeIcon>
  );
}

export function WalletIcon(props) {
  return (
    <StrokeIcon {...props}>
      <path d="M4 7h16v12H4z" />
      <path d="M4 7l2-3h12l2 3M9 12h6" />
    </StrokeIcon>
  );
}

export function PlaneIcon(props) {
  return (
    <StrokeIcon {...props}>
      <path d="M2.5 13.5 21 7.5c.9-.3 1.4.8.6 1.3L6 17.5l-3.5-1.5zM8 11.5 5 6.5l2-.6 6 3.6" />
    </StrokeIcon>
  );
}

export function TrainIcon(props) {
  return (
    <StrokeIcon {...props}>
      <rect x="5" y="3" width="14" height="14" rx="3" />
      <path d="M5 11h14M9 21l1.5-4M15 21l-1.5-4" />
      <circle cx="9" cy="14" r=".8" />
      <circle cx="15" cy="14" r=".8" />
    </StrokeIcon>
  );
}

export function BedIcon(props) {
  return (
    <StrokeIcon {...props}>
      <path d="M3 18V7M3 14h18v4M21 14v-2.5a3 3 0 0 0-3-3h-7v5.5" />
      <circle cx="7" cy="11" r="2" />
    </StrokeIcon>
  );
}
