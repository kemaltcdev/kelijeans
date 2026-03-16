import { SyntheticEvent } from 'react';

// Minimal SVG placeholder: product silhouette on brand-grey background
const FALLBACK_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='533' fill='none'%3E%3Crect width='400' height='533' fill='%23F0F0F0'/%3E%3Cpath d='M176 230h48v8h-48zm0 20h48v8h-48zm-8 28h64v8h-64z' fill='%23D5D5D5'/%3E%3Crect x='172' y='190' width='56' height='20' rx='2' fill='%23D5D5D5'/%3E%3C/svg%3E`;

export function handleImageError(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.src !== FALLBACK_SVG) {
    img.src = FALLBACK_SVG;
  }
}

// For logo images — hide broken image, let alt text or parent content show
export function handleLogoError(e: SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = 'none';
}
