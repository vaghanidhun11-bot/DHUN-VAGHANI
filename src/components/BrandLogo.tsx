import React from 'react';

interface BrandLogoProps {
  variant?: 'header' | 'footer' | 'seal';
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'header',
  onClick,
}) => {
  const isFooter = variant === 'footer';

  if (variant === 'seal') {
    return (
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-[#B58B68]/60 bg-[#FFF9F0] text-[#65412D]">
        <svg
          viewBox="0 0 48 48"
          className="w-8 h-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r="20"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="2 2"
          />
          <path
            d="M24 9V25M24 9C20 14 19 20 24 25C29 20 28 14 24 9ZM24 9C17.5 14.5 16.5 21.5 24 25C31.5 21.5 30.5 14.5 24 9Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="22.3"
            y="25"
            width="3.4"
            height="12"
            rx="1.7"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-3 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
      aria-label="The Whisk Room – Bakery & Café Home"
    >
      <span
        className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-transform duration-200 group-hover:scale-105 ${
          isFooter
            ? 'border-[#B58B68]/50 bg-[#65412D] text-[#F9EBD8]'
            : 'border-[#65412D]/25 bg-[#F9EBD8] text-[#65412D]'
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          className="w-6 h-6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M20 6V21"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M20 6C16.5 10.5 15.8 16 20 21C24.2 16 23.5 10.5 20 6Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M20 6C14 11 13.5 17.5 20 21C26.5 17.5 26 11 20 6Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <rect
            x="18.4"
            y="21"
            width="3.2"
            height="11.5"
            rx="1.6"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M12.5 29.5C10.5 26.5 10.5 22.5 12 19.5M27.5 29.5C29.5 26.5 29.5 22.5 28 19.5"
            stroke="#B58B68"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={`font-serif text-xl sm:text-2xl font-semibold tracking-tight ${
          isFooter ? 'text-[#FFF9F0]' : 'text-[#65412D]'
        }`}
      >
        The Whisk Room
      </span>
    </button>
  );
};
