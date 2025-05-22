
import CategoryLayout from "@/components/layouts/CategoryLayout";
import ProductCarousel from "@/components/ProductCarousel";

const WomenCategory = () => {
  // Women's products - Casual wear
  const casualProducts = [
    {
      id: 'women-casual1',
      name: 'Relaxed Fit Blouse',
      price: 1199,
      originalPrice: 1699,
      image: '/public/placeholder.svg',
      category: 'CASUAL'
    },
    {
      id: 'women-casual2',
      name: 'Weekend Comfort Tee',
      price: 899,
      image: '/public/placeholder.svg',
      badge: 'NEW',
      category: 'CASUAL'
    },
    {
      id: 'women-casual3',
      name: 'Everyday Essentials Top',
      price: 799,
      originalPrice: 1099,
      image: '/public/placeholder.svg',
      category: 'CASUAL'
    },
    {
      id: 'women-casual4',
      name: 'Leisure Day Cotton Shirt',
      price: 1299,
      image: '/public/placeholder.svg',
      category: 'CASUAL'
    },
  ];

  // Women's products - Dresses
  const dressProducts = [
    {
      id: 'women-dress1',
      name: 'Summer Breeze Midi Dress',
      price: 1899,
      originalPrice: 2499,
      image: '/public/placeholder.svg',
      category: 'DRESSES'
    },
    {
      id: 'women-dress2',
      name: 'Evening Party A-Line',
      price: 2499,
      image: '/public/placeholder.svg',
      badge: 'PREMIUM',
      category: 'DRESSES'
    },
    {
      id: 'women-dress3',
      name: 'Casual Day Wrap Dress',
      price: 1799,
      image: '/public/placeholder.svg',
      category: 'DRESSES'
    },
    {
      id: 'women-dress4',
      name: 'Floral Print Sundress',
      price: 1599,
      originalPrice: 1999,
      image: '/public/placeholder.svg',
      category: 'DRESSES'
    },
  ];

  // Women's products - Accessories
  const accessoryProducts = [
    {
      id: 'women-acc1',
      name: 'Statement Necklace',
      price: 899,
      image: '/public/placeholder.svg',
      badge: 'TRENDING',
      category: 'ACCESSORIES'
    },
    {
      id: 'women-acc2',
      name: 'Summer Straw Hat',
      price: 699,
      originalPrice: 999,
      image: '/public/placeholder.svg',
      category: 'ACCESSORIES'
    },
    {
      id: 'women-acc3',
      name: 'Boho Style Earrings',
      price: 599,
      image: '/public/placeholder.svg',
      category: 'ACCESSORIES'
    },
    {
      id: 'women-acc4',
      name: 'Minimalist Watch',
      price: 1999,
      originalPrice: 2499,
      image: '/public/placeholder.svg',
      category: 'ACCESSORIES'
    },
  ];

  return (
    <CategoryLayout 
      title="WOMEN'S COLLECTION" 
      description="Express yourself with our latest women's fashion, from casual to elegant styles"
    >
      <ProductCarousel title="CASUAL WEAR" products={casualProducts} />
      <ProductCarousel title="DRESSES" products={dressProducts} />
      <ProductCarousel title="ACCESSORIES" products={accessoryProducts} />
    </CategoryLayout>
  );
};

export default WomenCategory;
