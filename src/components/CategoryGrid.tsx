
import { Link } from 'react-router-dom';

interface Category {
  id: string;
  name: string;
  image: string;
  link: string;
}

interface CategoryGridProps {
  title: string;
  categories: Category[];
}

const CategoryGrid = ({ title, categories }: CategoryGridProps) => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">{title}</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => (
            <Link 
              key={category.id}
              to={category.link}
              className="category-card"
            >
              <img 
                src={category.image} 
                alt={category.name} 
                className="category-card-image"
              />
              <div className="category-card-title">
                {category.name}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
