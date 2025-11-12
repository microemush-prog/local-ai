import React from 'react';

export const CogIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 20V10"/>
    <path d="M12 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/>
    <path d="M12 20a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/>
    <path d="M20 12H4"/>
    <path d="M10 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0Z"/>
    <path d="M20 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0Z"/>
  </svg>
);
