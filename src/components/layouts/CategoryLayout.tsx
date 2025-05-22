
import { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface CategoryLayoutProps {
  children: ReactNode;
  title: string;
  description?: string;
  bannerImage?: string;
}

const CategoryLayout = ({ children, title, description, bannerImage = "/public/placeholder.svg" }: CategoryLayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        <div className="relative h-[40vh] bg-sutrawears-main bg-opacity-10 flex items-center justify-center">
          <img
            src={bannerImage}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
          <div className="relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
            {description && <p className="text-lg max-w-2xl mx-auto">{description}</p>}
          </div>
        </div>
        
        {children}
      </main>
      
      <Footer />
    </div>
  );
};

export default CategoryLayout;
