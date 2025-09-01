import type { SVGProps } from 'react';

const HoodedFigureIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="36"
    height="36"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12,2a10,10,0,0,0-8.5,15.2A10,10,0,0,0,12,22a10,10,0,0,0,8.5-4.8A10,10,0,0,0,12,2Z" fill="black" />
    <path d="M12 14c-4 0-6 2-6 4v2h12v-2c0-2-2-4-6-4z" fill="black" />
    <path d="M12 2a10 10 0 0 0-8.5 15.2 1 1 0 0 0 .5.8 10 10 0 0 0 16 0 1 1 0 0 0 .5-.8A10 10 0 0 0 12 2Z" stroke="#444" />
    <g style={{ filter: 'drop-shadow(0 0 3px hsl(var(--primary)))' }}>
      <circle cx="9.5" cy="12" r="1" fill="hsl(var(--primary))" />
      <circle cx="14.5" cy="12" r="1" fill="hsl(var(--primary))" />
    </g>
  </svg>
);

export function BlackShoppeLogo() {
  return (
    <div className="flex items-center gap-3 p-2">
      <HoodedFigureIcon />
      <h1 className="text-xl font-bold tracking-widest text-gray-200 whitespace-nowrap group-data-[collapsible=icon]:hidden">
        BLACK SHOPPE
      </h1>
    </div>
  );
}
