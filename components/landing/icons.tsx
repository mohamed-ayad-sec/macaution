import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export const CheckIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M3 8.5l3.5 3.5L13 5" />
  </svg>
);

export const CheckCircleIcon = (p: IconProps) => (
  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" {...p}>
    <circle cx="10" cy="10" r="9" fill="currentColor" opacity=".18" />
    <path d="M6 10.5l2.8 2.8L14.5 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

export const ArrowRightIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

export const PlusIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}>
    <path d="M8 3v10M3 8h10" />
  </svg>
);

export const SparkleIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" {...p}>
    <path d="M8 1l1.5 4.5L14 7l-4.5 1.5L8 13l-1.5-4.5L2 7l4.5-1.5L8 1z" />
  </svg>
);

export const MailIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}>
    <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
    <path d="M3 5l5 4 5-4" />
  </svg>
);

export const DocIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M4 1.5h5L12.5 5v9.5H4z" />
    <path d="M9 1.5V5h3.5M5.5 8h5M5.5 10.5h5M5.5 6h2.5" />
  </svg>
);

export const ShieldIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M8 1.5L13 3v5c0 3.5-2.5 5.8-5 6.5C5.5 13.8 3 11.5 3 8V3l5-1.5z" />
    <path d="M6 8l1.5 1.5L10 7" />
  </svg>
);

export const LockIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}>
    <rect x="3" y="7" width="10" height="7" rx="1.5" />
    <path d="M5.5 7V5a2.5 2.5 0 015 0v2" />
  </svg>
);
