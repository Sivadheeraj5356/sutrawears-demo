
import { useState } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  category: string;
  className?: string;
}

const ProductCard = ({ 
  id, 
  name, 
  price, 
  originalPrice, 
  image, 
  badge,
  category,
  className 
}: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
  
  return (
    <div 
      className={cn("product-card bg-white", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${id}`} className="block">
        <div className="relative overflow-hidden">
          {badge && (
            <div className="product-card-badge">{badge}</div>
          )}
          
          {originalPrice && (
            <div className="absolute top-2 right-2 bg-threadverse-pink text-threadverse-dark px-2 py-1 rounded-md text-xs font-semibold">
              {discount}% OFF
            </div>
          )}
          
          <img 
            src={image} 
            alt={name} 
            className="product-card-image"
          />
          
          <div 
            className={`absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center space-y-2 transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Button size="sm" className="bg-white text-threadverse-dark hover:bg-threadverse-light">
              Quick View
            </Button>
            <Button size="sm" className="bg-threadverse-purple hover:bg-opacity-90">
              <ShoppingBag size={16} className="mr-1" /> Add to Bag
            </Button>
          </div>
        </div>
        
        <div className="p-4">
          <div className="text-xs text-gray-500 mb-1">{category}</div>
          <h3 className="font-medium text-lg mb-1 line-clamp-1">{name}</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <span className="font-bold text-threadverse-purple">₹{price}</span>
              {originalPrice && (
                <span className="text-gray-500 line-through ml-2 text-sm">₹{originalPrice}</span>
              )}
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Heart size={18} className="text-gray-500 hover:text-threadverse-pink transition-colors" />
            </Button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
