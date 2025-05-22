
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  User,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

const Navbar = () => {
  const isMobile = useIsMobile();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  // Mock cart count - in a real app, this would be managed through context or state management
  const cartCount = 3;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const categories = [
    { name: 'WOMEN', link: '/women', subcategories: ['Tops', 'Dresses', 'Bottoms', 'Accessories'] },
    { name: 'MEN', link: '/men', subcategories: ['T-Shirts', 'Shirts', 'Bottoms', 'Oversized Fits'] },
    { name: 'KIDS', link: '/kids', subcategories: ['Boys', 'Girls', 'Infants', 'Teens'] },
    { name: 'SUMMER COLLECTION', link: '/summer', subcategories: ['Beach Wear', 'Light Fabrics', 'Hats & Caps'] },
    { name: 'TOPWEAR', link: '/topwear', subcategories: ['All T-Shirts', 'Oversized T-Shirts', 'Shirts', 'Polos'] },
    { name: 'BOTTOMWEAR', link: '/bottomwear', subcategories: ['Joggers', 'Shorts', 'Jeans', 'Pants'] },
    { name: 'BESTSELLERS', link: '/bestsellers', subcategories: ['Top Rated', 'Most Reviewed', 'Staff Picks'] },
    { name: 'FOOTWEAR', link: '/footwear', subcategories: ['Sneakers', 'Slides', 'Socks', 'Sports'] }
  ];

  return (
    <header className="relative z-50">
      <div className="bg-sutrawears-main text-white py-2">
        <div className="container flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="hidden md:inline">🇮🇳 India</span>
            <Link to="/track-order" className="text-sm hover:underline hidden md:inline">Track Order</Link>
            <Link to="/contact" className="text-sm hover:underline hidden md:inline">Contact Us</Link>
          </div>
          <div>
            <Link to="/download" className="text-sm flex items-center hover:underline">
              <span>Download App</span>
            </Link>
          </div>
        </div>
      </div>
      
      <div className="bg-white py-4 shadow-sm">
        <div className="container flex items-center justify-between">
          <div className="flex items-center">
            {isMobile && (
              <Button variant="ghost" size="icon" onClick={toggleMenu} className="mr-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </Button>
            )}
            <Link to="/" className="mr-6">
              <h1 className="text-2xl font-bold text-sutrawears-main">SutraWears</h1>
            </Link>
            
            {!isMobile && (
              <nav className="hidden md:flex items-center space-x-6">
                {categories.slice(0, 4).map((category) => (
                  <div 
                    key={category.name}
                    className="relative group"
                    onMouseEnter={() => setHoveredCategory(category.name)}
                    onMouseLeave={() => setHoveredCategory(null)}
                  >
                    <Link 
                      to={category.link} 
                      className="nav-link font-medium flex items-center"
                    >
                      {category.name} <ChevronDown size={16} className="ml-1" />
                    </Link>
                    {hoveredCategory === category.name && (
                      <div className="absolute top-full left-0 bg-white shadow-lg rounded-md mt-1 p-4 w-48 animate-fade-in">
                        <div className="grid gap-2">
                          {category.subcategories.map((sub) => (
                            <Link 
                              key={sub}
                              to={`${category.link}/${sub.toLowerCase().replace(' ', '-')}`}
                              className="hover:text-sutrawears-main text-sm"
                            >
                              {sub}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="hidden md:block w-64">
              <div className="relative">
                <Input placeholder="Search..." className="pl-8" />
                <Search size={16} className="absolute left-2.5 top-3 text-gray-400" />
              </div>
            </div>
            <Button variant="ghost" size="icon">
              <User size={20} />
            </Button>
            <Button variant="ghost" size="icon">
              <Heart size={20} />
            </Button>
            <Link to="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingBag size={20} />
                <span className="absolute top-0 right-0 bg-sutrawears-main text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {isMobile && isMenuOpen && (
        <div className="fixed inset-0 top-[105px] bg-white z-40 overflow-y-auto pb-20 animate-fade-in">
          <div className="p-4">
            <div className="relative mb-4">
              <Input placeholder="Search..." className="pl-8" />
              <Search size={16} className="absolute left-2.5 top-3 text-gray-400" />
            </div>
            
            <nav className="flex flex-col space-y-4">
              {categories.map((category) => (
                <div key={category.name} className="border-b pb-2">
                  <Link 
                    to={category.link} 
                    className="font-medium block py-1"
                  >
                    {category.name}
                  </Link>
                  <div className="ml-4 mt-1 grid gap-1">
                    {category.subcategories.map((sub) => (
                      <Link 
                        key={sub}
                        to={`${category.link}/${sub.toLowerCase().replace(' ', '-')}`}
                        className="text-sm text-gray-600 py-1"
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
