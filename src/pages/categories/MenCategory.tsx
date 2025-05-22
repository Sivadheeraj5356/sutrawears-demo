
import CategoryLayout from "@/components/layouts/CategoryLayout";
import ProductCarousel from "@/components/ProductCarousel";

const MenCategory = () => {
  // Men's products - Casual wear
  const casualProducts = [
    {
      id: 'men-casual1',
      name: 'Urban Fit Casual Tee',
      price: 999,
      originalPrice: 1499,
      image: '/public/placeholder.svg',
      category: 'CASUAL'
    },
    {
      id: 'men-casual2',
      name: 'Weekend Lounge Shirt',
      price: 1299,
      image: '/public/placeholder.svg',
      badge: 'NEW',
      category: 'CASUAL'
    },
    {
      id: 'men-casual3',
      name: 'Relaxed Fit Crew Neck',
      price: 799,
      originalPrice: 1199,
      image: '/public/placeholder.svg',
      category: 'CASUAL'
    },
    {
      id: 'men-casual4',
      name: 'Everyday Essential Tee',
      price: 699,
      image: '/public/placeholder.svg',
      category: 'CASUAL'
    },
    {
      id: 'men-casual5',
      name: 'Summer Cotton Shirt',
      price: 1499,
      image: '/public/placeholder.svg',
      category: 'CASUAL'
    },
  ];

  // Men's products - Formal wear
  const formalProducts = [
    {
      id: 'men-formal1',
      name: 'Classic Business Shirt',
      price: 1899,
      originalPrice: 2499,
      image: '/public/placeholder.svg',
      category: 'FORMAL'
    },
    {
      id: 'men-formal2',
      name: 'Office Hour Slim Fit',
      price: 2299,
      image: '/public/placeholder.svg',
      badge: 'PREMIUM',
      category: 'FORMAL'
    },
    {
      id: 'men-formal3',
      name: 'Executive Button Down',
      price: 1799,
      image: '/public/placeholder.svg',
      category: 'FORMAL'
    },
    {
      id: 'men-formal4',
      name: 'Meeting Ready Oxford',
      price: 2199,
      originalPrice: 2799,
      image: '/public/placeholder.svg',
      category: 'FORMAL'
    },
  ];

  // Men's products - Streetwear
  const streetwearProducts = [
    {
      id: 'men-street1',
      name: 'Urban Hip Hop Tee',
      price: 1499,
      image: '/public/placeholder.svg',
      badge: 'TRENDING',
      category: 'STREETWEAR'
    },
    {
      id: 'men-street2',
      name: 'City Explorer Oversized',
      price: 1699,
      originalPrice: 2199,
      image: '/public/placeholder.svg',
      category: 'STREETWEAR'
    },
    {
      id: 'men-street3',
      name: 'Graffiti Art Hoodie',
      price: 2499,
      image: '/public/placeholder.svg',
      category: 'STREETWEAR'
    },
    {
      id: 'men-street4',
      name: 'Urban Culture Sweatshirt',
      price: 1999,
      originalPrice: 2499,
      image: '/public/placeholder.svg',
      category: 'STREETWEAR'
    },
  ];

  return (
    <CategoryLayout 
      title="MEN'S COLLECTION" 
      description="Discover our latest men's apparel, from casual comfort to business essentials"
    >
      <ProductCarousel title="CASUAL WEAR" products={casualProducts} />
      <ProductCarousel title="FORMAL WEAR" products={formalProducts} />
      <ProductCarousel title="STREETWEAR" products={streetwearProducts} />
    </CategoryLayout>
  );
};

export default MenCategory;
