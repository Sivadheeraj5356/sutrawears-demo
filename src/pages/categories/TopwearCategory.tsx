
import CategoryLayout from "@/components/layouts/CategoryLayout";
import ProductCarousel from "@/components/ProductCarousel";

const TopwearCategory = () => {
  // T-shirts
  const tshirtProducts = [
    {
      id: 'topwear-tshirt1',
      name: 'Classic Crew Neck',
      price: 899,
      originalPrice: 1199,
      image: '/public/placeholder.svg',
      category: 'T-SHIRTS'
    },
    {
      id: 'topwear-tshirt2',
      name: 'Oversized Graphic Tee',
      price: 1299,
      image: '/public/placeholder.svg',
      badge: 'BESTSELLER',
      category: 'T-SHIRTS'
    },
    {
      id: 'topwear-tshirt3',
      name: 'V-Neck Essential',
      price: 799,
      image: '/public/placeholder.svg',
      category: 'T-SHIRTS'
    },
    {
      id: 'topwear-tshirt4',
      name: 'Premium Cotton Tee',
      price: 999,
      originalPrice: 1299,
      image: '/public/placeholder.svg',
      category: 'T-SHIRTS'
    },
  ];

  // Polos
  const poloProducts = [
    {
      id: 'topwear-polo1',
      name: 'Classic Fit Polo',
      price: 1499,
      originalPrice: 1899,
      image: '/public/placeholder.svg',
      category: 'POLOS'
    },
    {
      id: 'topwear-polo2',
      name: 'Sports Performance Polo',
      price: 1699,
      image: '/public/placeholder.svg',
      badge: 'NEW',
      category: 'POLOS'
    },
    {
      id: 'topwear-polo3',
      name: 'Striped Summer Polo',
      price: 1599,
      image: '/public/placeholder.svg',
      category: 'POLOS'
    },
    {
      id: 'topwear-polo4',
      name: 'Premium Cotton Pique',
      price: 1899,
      originalPrice: 2299,
      image: '/public/placeholder.svg',
      category: 'POLOS'
    },
  ];

  // Shirts
  const shirtProducts = [
    {
      id: 'topwear-shirt1',
      name: 'Casual Oxford Button-Down',
      price: 1799,
      originalPrice: 2199,
      image: '/public/placeholder.svg',
      category: 'SHIRTS'
    },
    {
      id: 'topwear-shirt2',
      name: 'Linen Summer Shirt',
      price: 1999,
      image: '/public/placeholder.svg',
      badge: 'PREMIUM',
      category: 'SHIRTS'
    },
    {
      id: 'topwear-shirt3',
      name: 'Formal Business Shirt',
      price: 2299,
      image: '/public/placeholder.svg',
      category: 'SHIRTS'
    },
    {
      id: 'topwear-shirt4',
      name: 'Casual Check Pattern',
      price: 1699,
      originalPrice: 1999,
      image: '/public/placeholder.svg',
      category: 'SHIRTS'
    },
  ];

  return (
    <CategoryLayout 
      title="TOPWEAR COLLECTION" 
      description="Quality tops for every style and occasion"
    >
      <ProductCarousel title="T-SHIRTS" products={tshirtProducts} />
      <ProductCarousel title="POLOS" products={poloProducts} />
      <ProductCarousel title="SHIRTS" products={shirtProducts} />
    </CategoryLayout>
  );
};

export default TopwearCategory;
