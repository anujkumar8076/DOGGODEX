import * as React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function PawIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <ellipse cx="6" cy="11" rx="1.7" ry="2.3" fill="currentColor" stroke="none" />
      <ellipse cx="10" cy="8" rx="1.7" ry="2.3" fill="currentColor" stroke="none" />
      <ellipse cx="14" cy="8" rx="1.7" ry="2.3" fill="currentColor" stroke="none" />
      <ellipse cx="18" cy="11" rx="1.7" ry="2.3" fill="currentColor" stroke="none" />
      <path
        d="M12 12c-2.5 0-4.5 1.7-5 3.7-.4 1.6.8 3 2.5 3 1 0 1.8-.4 2.5-.4s1.5.4 2.5.4c1.7 0 2.9-1.4 2.5-3-.5-2-2.5-3.7-5-3.7Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export function BoneIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6.5 7.5a2.2 2.2 0 1 0-2 2L9 14l5-5-4.5-4.5a2.2 2.2 0 1 0-3 3Z" />
      <path d="M17.5 16.5a2.2 2.2 0 1 0 2-2L15 10" />
      <path d="M19.5 14.5a2.2 2.2 0 1 1 -3 3" />
    </svg>
  );
}

export function FrisbeeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <ellipse cx="12" cy="13" rx="9" ry="4.5" />
      <ellipse cx="12" cy="11.5" rx="9" ry="4.5" fill="currentColor" stroke="none" opacity="0.18" />
      <ellipse cx="12" cy="11.5" rx="4" ry="2" />
    </svg>
  );
}
