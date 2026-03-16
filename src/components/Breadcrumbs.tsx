import { Link } from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Navigacijska putanja" className="text-xs uppercase tracking-[0.2em] font-bold text-[#7A7A7A] flex items-center gap-2 flex-wrap">
      <Link to="/" className="hover:text-[#0F0F10] transition-colors">
        Početna
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          <span className="text-[#C0C0C0]">/</span>
          {item.to ? (
            <Link to={item.to} className="hover:text-[#0F0F10] transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-[#0F0F10]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
