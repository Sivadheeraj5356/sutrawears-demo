
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MinusCircle, PlusCircle, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size: string;
  category: string;
}

const Cart = () => {
  // Mock cart data - in a real app, this would be managed through context or state management
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'cart-item1',
      name: 'Classic Fit Polo',
      price: 1499,
      image: '/public/placeholder.svg',
      quantity: 1,
      size: 'M',
      category: 'MEN'
    },
    {
      id: 'cart-item2',
      name: 'Summer Breeze Midi Dress',
      price: 1899,
      image: '/public/placeholder.svg',
      quantity: 2,
      size: 'S',
      category: 'WOMEN'
    },
    {
      id: 'cart-item3',
      name: 'Graphic Print T-shirt',
      price: 699,
      image: '/public/placeholder.svg',
      quantity: 1,
      size: 'L',
      category: 'KIDS'
    }
  ]);

  const increaseQuantity = (id: string) => {
    setCartItems(items => items.map(item => 
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decreaseQuantity = (id: string) => {
    setCartItems(items => items.map(item => 
      item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
    ));
  };

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 99 : 0;
  const total = subtotal + shipping;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow container py-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-8 flex items-center">
          <ShoppingBag className="mr-2" /> Your Shopping Bag
        </h1>

        {cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="p-4 border-b">
                  <h2 className="font-medium">Items ({cartItems.length})</h2>
                </div>
                
                <ul className="divide-y">
                  {cartItems.map((item) => (
                    <li key={item.id} className="p-4 flex flex-col sm:flex-row">
                      <div className="flex-shrink-0 w-full sm:w-24 h-24 bg-gray-100 rounded-md overflow-hidden mb-4 sm:mb-0">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-grow sm:ml-4">
                        <div className="flex flex-wrap justify-between mb-2">
                          <h3 className="font-medium">{item.name}</h3>
                          <span className="font-bold">₹{item.price * item.quantity}</span>
                        </div>
                        
                        <div className="text-sm text-gray-500 mb-2">
                          <span className="mr-3">Size: {item.size}</span>
                          <span>Category: {item.category}</span>
                        </div>
                        
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center">
                            <button 
                              onClick={() => decreaseQuantity(item.id)}
                              className="text-gray-500 hover:text-sutrawears-main"
                              disabled={item.quantity <= 1}
                            >
                              <MinusCircle size={20} />
                            </button>
                            <span className="mx-2 w-8 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => increaseQuantity(item.id)}
                              className="text-gray-500 hover:text-sutrawears-main"
                            >
                              <PlusCircle size={20} />
                            </button>
                          </div>
                          
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="text-red-500 hover:text-red-700 flex items-center"
                          >
                            <Trash2 size={18} className="mr-1" /> Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
                <h2 className="font-bold text-lg mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>₹{shipping}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between font-bold">
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>
                
                <Button className="w-full bg-sutrawears-main hover:bg-opacity-90">
                  Proceed to Checkout
                </Button>
                
                <div className="mt-4">
                  <Link to="/" className="text-sutrawears-main hover:underline block text-center">
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <ShoppingBag size={64} className="mx-auto mb-4 text-gray-300" />
            <h2 className="text-2xl font-medium mb-2">Your bag is empty</h2>
            <p className="text-gray-500 mb-6">Looks like you haven't added anything to your bag yet.</p>
            <Link to="/">
              <Button className="bg-sutrawears-main hover:bg-opacity-90">
                Start Shopping
              </Button>
            </Link>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Cart;
