import { MenuItem } from './MenuItem';

export interface MenuItemData {
  id: string;
  name: string;
  description: string;
  price: string;
  image?: string;
}

interface MenuSectionProps {
  title: string;
  items: MenuItemData[];
  columns?: number;
}

export function MenuSection({ title, items, columns = 1 }: MenuSectionProps) {
  const gridClass = columns === 2 
    ? "grid md:grid-cols-2 gap-8 max-w-5xl mx-auto" 
    : "grid gap-8 max-w-4xl mx-auto";
  
  return (
    <section className="mb-16">
      <div className="text-center mb-12">
        <div className="inline-block relative">
          <h2 className="text-white tracking-wider mb-2">{title}</h2>
          <div className="h-px w-full bg-gradient-to-r from-transparent via-red-500/50 to-transparent"></div>
        </div>
      </div>
      <div className={gridClass}>
        {items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}