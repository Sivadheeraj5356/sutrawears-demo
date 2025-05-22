
import CategoryLayout from "@/components/layouts/CategoryLayout";
import ProductCarousel from "@/components/ProductCarousel";

const BottomwearCategory = () => {
  // Jeans
  const jeansProducts = [
    {
      id: 'bottomwear-jeans1',
      name: 'Classic Blue Slim Fit',
      price: 1899,
      originalPrice: 2299,
      image: '/public/placeholder.svg',
      category: 'JEANS'
    },
    {
      id: 'bottomwear-jeans2',
      name: 'Distressed Skinny Jeans',
      price: 2099,
      image: '/public/placeholder.svg',
      badge: 'TRENDING',
      category: 'JEANS'
    },
    {
      id: 'bottomwear-jeans3',
      name: 'Straight Leg Black Denim',
      price: 1799,
      image: '/public/placeholder.svg',
      category: 'JEANS'
    },
    {
      id: 'bottomwear-jeans4',
      name: 'Relaxed Fit Light Wash',
      price: 1999,
      originalPrice: 2499,
      image: '/public/placeholder.svg',
      category: 'JEANS'
    },
  ];

  // Shorts
  const shortsProducts = [
    {
      id: 'bottomwear-shorts1',
      name: 'Casual Chino Shorts',
      price: 1299,
      originalPrice: 1599,
      image: '/public/placeholder.svg',
      category: 'SHORTS'
    },
    {
      id: 'bottomwear-shorts2',
      name: 'Active Sports Shorts',
      price: 999,
      image: '/public/placeholder.svg',
      badge: 'BESTSELLER',
      category: 'SHORTS'
    },
    {
      id: 'bottomwear-shorts3',
      name: 'Denim Summer Shorts',
      price: 1399,
      image: '/public/placeholder.svg',
      category: 'SHORTS'
    },
    {
      id: 'bottomwear-shorts4',
      name: 'Cargo Pocket Shorts',
      price: 1499,
      originalPrice: 1799,
      image: '/public/placeholder.svg',
      category: 'SHORTS'
    },
  ];

  // Joggers
  const joggerProducts = [
    {
      id: 'bottomwear-joggers1',
      name: 'Everyday Comfort Joggers',
      price: 1599,
      originalPrice: 1999,
      image: '/public/placeholder.svg',
      category: 'JOGGERS'
    },
    {
      id: 'bottomwear-joggers2',
      name: 'Athletic Performance Track',
      price: 1799,
      image: '/public/placeholder.svg',
      badge: 'NEW',
      category: 'JOGGERS'
    },
    {
      id: 'bottomwear-joggers3',
      name: 'Cargo Style Joggers',
      price: 1899,
      image: '/public/placeholder.svg',
      category: 'JOGGERS'
    },
    {
      id: 'bottomwear-joggers4',
      name: 'Slim Fit Street Joggers',
      price: 1699,
      originalPrice: 1999,
      image: '/public/placeholder.svg',
      category: 'JOGGERS'
    },
  ];

  return (
    <CategoryLayout 
      title="BOTTOMWEAR COLLECTION" 
      description="Stylish and comfortable bottoms for every occasion"
    >
      <ProductCarousel title="JEANS" products={jeansProducts} />
      <ProductCarousel title="SHORTS" products={shortsProducts} />
      <ProductCarousel title="JOGGERS" products={joggerProducts} />
    </CategoryLayout>
  );
};

export default BottomwearCategory;
