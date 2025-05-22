
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow flex items-center justify-center py-16 bg-threadverse-light">
        <div className="container max-w-2xl mx-auto text-center px-4">
          <h1 className="text-8xl md:text-9xl font-bold text-threadverse-purple">404</h1>
          <h2 className="text-2xl md:text-3xl font-medium mt-4 mb-6">Oops! Page Not Found</h2>
          <p className="text-gray-600 mb-8">
            We couldn't find the page you were looking for. Maybe our products are too trendy and moved elsewhere.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild className="bg-threadverse-purple hover:bg-opacity-90">
              <Link to="/">Back to Homepage</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/new-arrivals">Explore New Arrivals</Link>
            </Button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default NotFound;
