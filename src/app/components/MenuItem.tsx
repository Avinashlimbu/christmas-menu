import { ImageWithFallback } from './figma/ImageWithFallback';
import { MenuItemData } from './MenuSection';

interface MenuItemProps {
  item: MenuItemData;
}

export function MenuItem({ item }: MenuItemProps) {
  return (
    <div className="group relative">
      {/* Hover glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/5 to-red-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg blur-xl"></div>
      
      <div className="relative bg-neutral-900/50 backdrop-blur-sm border border-red-900/20 rounded-lg p-6 group-hover:border-red-500/30 transition-all duration-300">
        {item.image && (
          <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden mb-4">
            <ImageWithFallback
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
        )}
        <div>
          <div className="flex justify-between items-start gap-4 mb-3">
            <h3 className="text-white tracking-wide">{item.name}</h3>
            {item.price && <span className="text-red-400 flex-shrink-0 font-light">{item.price}</span>}
          </div>
          <p className="text-neutral-400 text-sm leading-relaxed font-light">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}