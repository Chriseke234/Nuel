import React from "react";

interface IconProps {
  name: string;
  className?: string;
}

export function CustomIcon({ name, className = "w-6 h-6" }: IconProps) {
  const normalizedName = name.toLowerCase();

  switch (normalizedName) {
    case "premiere":
    case "premiere pro":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeOpacity="0.2" />
          <path d="M7 8h4.5c1.4 0 2.5 1.1 2.5 2.5s-1.1 2.5-2.5 2.5H7v3M10 13H7" stroke="#EA38F8" strokeWidth="2" />
          <path d="M15 11v5" stroke="#39FF14" strokeWidth="2" />
          <circle cx="15" cy="8.5" r="0.75" fill="#39FF14" />
        </svg>
      );
    case "after effects":
    case "aftereffects":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeOpacity="0.2" />
          <path d="M7 16l3.5-8.5L14 16" stroke="#903df7" strokeWidth="2" />
          <path d="M8 13.5h5M16 13h4.5M16 10v6M17.5 10H20" stroke="#39FF14" strokeWidth="2" />
        </svg>
      );
    case "photoshop":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeOpacity="0.2" />
          <path d="M7 11.5c1.2 0 2 .5 2 1.3c0 .8-.5 1.1-1.5 1.2H7v1.5h1c1.8 0 3-.8 3-2.5c0-1.5-1.2-2.5-3-2.5H6v5.5H7v-3z" stroke="#38bdf8" strokeWidth="2" />
          <path d="M12.5 14.5c0 1 1 1.5 2 1.5c.7 0 1.3-.2 1.5-.5V14.5c-.2.2-.6.3-1 .3c-.6 0-1-.3-1-.8c0-.7.5-.9 1.5-1h.5v-.4c0-.5-.3-.7-1-.7c-.5 0-.9.1-1.2.4M16 12.5v3.5" stroke="#39FF14" strokeWidth="1.8" />
        </svg>
      );
    case "illustrator":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeOpacity="0.2" />
          <path d="M7 16l3.5-8.5L14 16" stroke="#f97316" strokeWidth="2" />
          <path d="M8.5 13.5h4" stroke="#f97316" strokeWidth="2" />
          <path d="M17 11v5M17 8.5v.5" stroke="#39FF14" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "capcut":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeOpacity="0.2" />
          <path d="M8 8h4v4H8z" stroke="#39FF14" strokeWidth="1.8" />
          <path d="M12 12h4v4h-4z" stroke="#4ade80" strokeWidth="1.8" />
          <path d="M12 8c2 0 4 2 4 4" stroke="#ffffff" strokeWidth="1.5" />
          <path d="M8 12c0 2 2 4 4 4" stroke="#ffffff" strokeWidth="1.5" />
        </svg>
      );
    case "davinci":
    case "davinci resolve":
    case "resolve":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.2" />
          <circle cx="12" cy="8.5" r="2.5" stroke="#ea580c" strokeWidth="2" />
          <circle cx="9" cy="14" r="2.5" stroke="#39FF14" strokeWidth="2" />
          <circle cx="15" cy="14" r="2.5" stroke="#0284c7" strokeWidth="2" />
        </svg>
      );
    case "instagram":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "youtube":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    case "email":
    case "mail":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      );
    case "star":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" stroke="none">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    case "arrow-up":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="19" x2="12" y2="5" />
          <polyline points="5 12 12 5 19 12" />
        </svg>
      );
    case "arrow-right":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      );
    case "play":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" stroke="none">
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
      );
    case "logo":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h8l8 8v8h-8z" stroke="#39FF14" />
          <polyline points="9 9 12 12 15 9" stroke="#ffffff" strokeWidth="2" />
        </svg>
      );
    case "menu":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      );
    case "close":
    case "x":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
        </svg>
      );
  }
}
