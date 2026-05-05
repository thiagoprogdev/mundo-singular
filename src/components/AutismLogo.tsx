import { motion } from 'framer-motion';

export default function AutismLogo({ size = "md", className = "" }: { size?: "sm" | "md" | "lg" | "xl", className?: string }) {
  const dimensions = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-24 h-24",
    xl: "w-48 h-48"
  };

  return (
    <div className={`${dimensions[size]} ${className} relative flex items-center justify-center`}>
      <img 
        src="https://raw.githubusercontent.com/stackblitz/stackblitz-images/main/autism-puzzle-logo.png" // Placeholder URL for now, user can replace or I will assume the upload exists as /logo.png in a real scenario
        alt="Mundo Singular Logo" 
        className="w-full h-full object-contain"
        referrerPolicy="no-referrer"
        onError={(e) => {
          // Fallback if image fails - same logic as before but simplified
          e.currentTarget.style.display = 'none';
          e.currentTarget.parentElement?.classList.add('grid', 'grid-cols-2', 'gap-0.5');
          const p1 = document.createElement('div'); p1.className = 'w-full h-full bg-autism-blue rounded-tl-md';
          const p2 = document.createElement('div'); p2.className = 'w-full h-full bg-autism-yellow rounded-tr-md';
          const p3 = document.createElement('div'); p3.className = 'w-full h-full bg-autism-red rounded-bl-md';
          const p4 = document.createElement('div'); p4.className = 'w-full h-full bg-autism-green rounded-br-md';
          e.currentTarget.parentElement?.appendChild(p1);
          e.currentTarget.parentElement?.appendChild(p2);
          e.currentTarget.parentElement?.appendChild(p3);
          e.currentTarget.parentElement?.appendChild(p4);
        }}
      />
    </div>
  );
}
