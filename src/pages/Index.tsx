
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProductGrid from '@/components/ProductGrid';
import CategoryGrid from '@/components/CategoryGrid';
import CountdownTimer from '@/components/CountdownTimer';
import Footer from '@/components/Footer';

const Index = () => {
  // Set a target date for the countdown (3 days from now)
  const targetDate = new useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 3);
    date.setHours(23, 59, 59, 0);
    return date;
  })[0];
  
  // New Arrivals Products
  const newArrivalsProducts = [
    {
      id: 'product1',
      name: 'Solo Leveling: Arise Oversized T-Shirt',
      price: 1299,
      originalPrice: 1999,
      image: '/public/placeholder.svg',
      badge: 'NEW',
      category: 'OVERSIZED FIT'
    },
    {
      id: 'product2',
      name: 'Peanuts: Motorsports Edition',
      price: 1299,
      originalPrice: 1799,
      image: '/public/placeholder.svg',
      badge: 'TRENDING',
      category: 'OVERSIZED FIT'
    },
    {
      id: 'product3',
      name: 'TSS Originals: Vagabond',
      price: 999,
      image: '/public/placeholder.svg',
      category: 'OVERSIZED FIT'
    },
    {
      id: 'product4',
      name: 'TSS Originals: Faded Blue Ghost',
      price: 1499,
      originalPrice: 1999,
      image: '/public/placeholder.svg',
      badge: 'BESTSELLER',
      category: 'PREMIUM INTERLOCK'
    },
  ];
  
  // Trending Products
  const trendingProducts = [
    {
      id: 'trending1',
      name: 'Campus Vibes College Hoodie',
      price: 1899,
      originalPrice: 2499,
      image: '/public/placeholder.svg',
      category: 'HOODIES'
    },
    {
      id: 'trending2',
      name: 'Anime Fusion Limited Edition',
      price: 1599,
      image: '/public/placeholder.svg',
      badge: 'LIMITED',
      category: 'GRAPHIC TEES'
    },
    {
      id: 'trending3',
      name: 'Retro Gaming T-Shirt',
      price: 999,
      originalPrice: 1299,
      image: '/public/placeholder.svg',
      category: 'GRAPHIC TEES'
    },
    {
      id: 'trending4',
      name: 'Urban Cargo Pants',
      price: 2199,
      image: '/public/placeholder.svg',
      category: 'BOTTOMWEAR'
    },
  ];
  
  // Categories
  const categories = [
    {
      id: 'cat1',
      name: 'OVERSIZED T-SHIRTS',
      image: '/public/placeholder.svg',
      link: '/category/oversized-tshirts'
    },
    {
      id: 'cat2',
      name: 'ALL BOTTOMS',
      image: '/public/placeholder.svg',
      link: '/category/bottoms'
    },
    {
      id: 'cat3',
      name: 'SHIRTS',
      image: '/public/placeholder.svg',
      link: '/category/shirts'
    },
    {
      id: 'cat4',
      name: 'POLOS',
      image: '/public/placeholder.svg',
      link: '/category/polos'
    },
    {
      id: 'cat5',
      name: 'SHORTS',
      image: '/public/placeholder.svg',
      link: '/category/shorts'
    },
    {
      id: 'cat6',
      name: 'SNEAKERS',
      image: '/public/placeholder.svg',
      link: '/category/sneakers'
    },
    {
      id: 'cat7',
      name: 'BOXERS',
      image: '/public/placeholder.svg',
      link: '/category/boxers'
    },
    {
      id: 'cat8',
      name: 'ACCESSORIES',
      image: '/public/placeholder.svg',
      link: '/category/accessories'
    },
  ];
  
  // Vibes (Shop by Mood)
  const vibes = [
    {
      id: 'vibe1',
      name: 'COLLEGE READY',
      image: '/public/placeholder.svg',
      link: '/vibes/college-ready'
    },
    {
      id: 'vibe2',
      name: 'ANIME LOVER',
      image: '/public/placeholder.svg',
      link: '/vibes/anime-lover'
    },
    {
      id: 'vibe3',
      name: 'STREET STYLE',
      image: '/public/placeholder.svg',
      link: '/vibes/street-style'
    },
    {
      id: 'vibe4',
      name: 'MINIMALIST',
      image: '/public/placeholder.svg',
      link: '/vibes/minimalist'
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        <HeroSection />
        
        <CountdownTimer 
          targetDate={targetDate} 
          title="Official Daredevil Tee Going Live for Non-Members In" 
        />
        
        <ProductGrid 
          title="NEW ARRIVALS" 
          viewAllLink="/new-arrivals" 
          products={newArrivalsProducts} 
        />
        
        <CategoryGrid 
          title="CATEGORIES" 
          categories={categories}
        />
        
        <div className="py-12 bg-threadverse-purple bg-opacity-10">
          <div className="container">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">SHOP BY VIBES</h2>
              <p className="text-gray-600">Find your perfect style match</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {vibes.map((vibe) => (
                <a 
                  key={vibe.id}
                  href={vibe.link}
                  className="group relative rounded-lg overflow-hidden aspect-[4/5]"
                >
                  <img 
                    src={vibe.image}
                    alt={vibe.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-threadverse-dark to-transparent opacity-70"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white">{vibe.name}</h3>
                    <span className="inline-block mt-2 text-white text-sm border-b border-white pb-1 transition-all group-hover:pb-2">
                      Explore Now
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <ProductGrid 
          title="TRENDING NOW" 
          viewAllLink="/trending" 
          products={trendingProducts} 
        />
        
        <section className="py-12 bg-threadverse-dark text-white">
          <div className="container">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">JOIN THE HYPE</h2>
              <p className="text-gray-300">Follow us on Instagram for exclusive drops and behind-the-scenes</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="aspect-square bg-threadverse-purple bg-opacity-20 overflow-hidden">
                  <img 
                    src="/public/placeholder.svg" 
                    alt={`Instagram post ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
            
            <div className="text-center mt-6">
              <a 
                href="https://instagram.com/threadverse" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 border border-white rounded-md hover:bg-white hover:text-threadverse-dark transition-colors"
              >
                @threadverse
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
