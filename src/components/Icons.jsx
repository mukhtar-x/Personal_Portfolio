import React from "react";

const base = (props) => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  ...props,
});

export const ArrowUpRight = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M7 17L17 7M17 7H8M17 7V16" />
  </svg>
);

export const ArrowRight = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ExternalLink = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M15 3h6v6M10 14L21 3M21 14v5a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h5" />
  </svg>
);

export const Menu = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const Close = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const Download = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M12 3v12M7 10l5 5 5-5M5 21h14" />
  </svg>
);

export const GitHub = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 00-6.2 0C6.5 2.5 5.4 2.8 5.4 2.8a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.2c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  </svg>
);

export const LinkedIn = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z" />
    <rect className="icon-stroke" x="2" y="9" width="4" height="12" />
    <circle className="icon-stroke" cx="4" cy="4" r="2" />
  </svg>
);

export const Instagram = (props) => (
  <svg {...base(props)}>
    <rect className="icon-stroke" x="2" y="2" width="20" height="20" rx="5" />
    <circle className="icon-stroke" cx="12" cy="12" r="4" />
    <line className="icon-stroke" x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
  </svg>
);

export const XTwitter = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M4 4l16 16M20 4L4 20" />
  </svg>
);

export const Mail = (props) => (
  <svg {...base(props)}>
    <rect className="icon-stroke" x="2" y="4" width="20" height="16" rx="3" />
    <path className="icon-stroke" d="M2 7l10 6 10-6" />
  </svg>
);

export const Send = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
  </svg>
);

export const MapPin = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
    <circle className="icon-stroke" cx="12" cy="10" r="3" />
  </svg>
);

export const Sparkle = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
  </svg>
);

export const Code = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
  </svg>
);

export const Layers = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M12 2l10 6-10 6L2 8l10-6z" />
    <path className="icon-stroke" d="M2 16l10 6 10-6M2 12l10 6 10-6" />
  </svg>
);

export const Smartphone = (props) => (
  <svg {...base(props)}>
    <rect className="icon-stroke" x="5" y="2" width="14" height="20" rx="3" />
    <line className="icon-stroke" x1="12" y1="18" x2="12" y2="18" />
  </svg>
);

export const Palette = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M12 2a10 10 0 100 20 2 2 0 002-2v-1a2 2 0 012-2h1a4 4 0 004-4 10 10 0 00-10-10z" />
    <circle className="icon-stroke" cx="7.5" cy="11.5" r="1" />
    <circle className="icon-stroke" cx="12" cy="7.5" r="1" />
    <circle className="icon-stroke" cx="16.5" cy="11.5" r="1" />
  </svg>
);

export const FolderGit = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
    <circle className="icon-stroke" cx="9" cy="13" r="1.5" />
    <circle className="icon-stroke" cx="15" cy="13" r="1.5" />
    <path className="icon-stroke" d="M10.5 13h3" />
  </svg>
);

export const Automation = (props) => (
  <svg {...base(props)}>
    <circle className="icon-stroke" cx="6" cy="6" r="2" />
    <circle className="icon-stroke" cx="18" cy="6" r="2" />
    <circle className="icon-stroke" cx="12" cy="18" r="2" />
    <path className="icon-stroke" d="M6 8v3a2 2 0 002 2h8a2 2 0 002-2V8M12 13v3" />
  </svg>
);

export const Briefcase = (props) => (
  <svg {...base(props)}>
    <rect className="icon-stroke" x="2" y="7" width="20" height="14" rx="2" />
    <path className="icon-stroke" d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" />
  </svg>
);

export const GraduationCap = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M2 9l10-5 10 5-10 5L2 9z" />
    <path className="icon-stroke" d="M6 11v5c0 1 2.7 3 6 3s6-2 6-3v-5" />
  </svg>
);

export const Quote = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M7 7H4a1 1 0 00-1 1v4a1 1 0 001 1h3v3a3 3 0 01-3 3M20 7h-3a1 1 0 00-1 1v4a1 1 0 001 1h3v3a3 3 0 01-3 3" />
  </svg>
);

export const Logo = (props) => (
  <svg width="30" height="30" viewBox="0 0 36 36" fill="none" {...props}>
    <rect x="2" y="2" width="32" height="32" rx="8" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
    <path d="M11 25V11h3.2l7.6 9.5V11H25v14h-3.2l-7.6-9.5V25H11z" fill="currentColor" />
  </svg>
);

export const Star = (props) => (
  <svg {...base(props)}>
    <path className="icon-stroke" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export default {
  ArrowUpRight, ArrowRight, ExternalLink, Menu, Close, Download,
  GitHub, LinkedIn, Instagram, XTwitter, Mail, Send, MapPin, Sparkle,
  Code, Layers, Smartphone, Palette, FolderGit, Automation, Briefcase, GraduationCap,
  Quote, Logo,
};
