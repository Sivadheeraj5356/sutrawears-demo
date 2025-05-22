
import CategoryLayout from "@/components/layouts/CategoryLayout";
import ProductCarousel from "@/components/ProductCarousel";

const KidsCategory = () => {
  // Kids' products - Boys
  const boysProducts = [
    {
      id: 'kids-boys1',
      name: 'Graphic Print T-shirt',
      price: 699,
      originalPrice: 999,
      image: '/public/placeholder.svg',
      category: 'BOYS'
    },
    {
      id: 'kids-boys2',
      name: 'Active Sports Tee',
      price: 799,
      image: '/public/placeholder.svg',
      badge: 'NEW',
      category: 'BOYS'
    },
    {
      id: 'kids-boys3',
      name: 'Casual Denim Shorts',
      price: 899,
      image: '/public/placeholder.svg',
      category: 'BOYS'
    },
    {
      id: 'kids-boys4',
      name: 'School Day Polo',
      price: 749,
      originalPrice: 999,
      image: '/public/placeholder.svg',
      category: 'BOYS'
    },
  ];

  // Kids' products - Girls
  const girlsProducts = [
    {
      id: 'kids-girls1',
      name: 'Floral Summer Dress',
      price: 999,
      originalPrice: 1299,
      image: '/public/placeholder.svg',
      category: 'GIRLS'
    },
    {
      id: 'kids-girls2',
      name: 'Cute Print T-shirt',
      price: 699,
      image: '/public/placeholder.svg',
      badge: 'POPULAR',
      category: 'GIRLS'
    },
    {
      id: 'kids-girls3',
      name: 'Playground Shorts',
      price: 799,
      image: '/public/placeholder.svg',
      category: 'GIRLS'
    },
    {
      id: 'kids-girls4',
      name: 'Everyday Comfort Top',
      price: 649,
      originalPrice: 899,
      image: '/public/placeholder.svg',
      category: 'GIRLS'
    },
  ];

  return (
    <CategoryLayout 
      title="KIDS' COLLECTION" 
      description="Fun, comfortable, and durable clothing for the little ones"
    >
      <ProductCarousel title="BOYS' WEAR" products={boysProducts} />
      <ProductCarousel title="GIRLS' WEAR" products={girlsProducts} />
    </CategoryLayout>
  );
};

export default KidsCategory;
