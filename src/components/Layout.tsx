import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  List, 
  PlusSquare, 
  ShoppingBag, 
  MessageSquare, 
  Heart, 
  Wallet, 
  Settings,
  Search,
  Bell,
  MessageCircle
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'My Listings', path: '/listings', icon: List },
  { name: 'Add New Listing', path: '/listings/new', icon: PlusSquare },
  { name: 'My Orders', path: '/orders', icon: ShoppingBag },
  { name: 'Messages', path: '/messages', icon: MessageSquare, badge: 3 },
  { name: 'Wishlist', path: '/wishlist', icon: Heart },
  { name: 'Earnings', path: '/earnings', icon: Wallet },
  { name: 'Profile Settings', path: '/settings', icon: Settings },
];

const Layout = () => {
  const location = useLocation();

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col hidden md:flex">
        <div className="p-6 flex items-center gap-2">
          <div className="w-8 h-8 bg-primary text-white rounded-md flex items-center justify-center font-bold text-lg">
            R
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-900">RentFits</span>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            const isAddListing = item.path === '/listings/new';
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-primary-light text-primary" 
                    : isAddListing
                      ? "text-primary hover:bg-primary-light"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-gray-400")} />
                  {item.name}
                </div>
                {item.badge && (
                  <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Promo Banner */}
        <div className="p-4 mt-auto">
          <div className="bg-primary-light rounded-xl p-4 text-center relative overflow-hidden">
            <h4 className="font-bold text-gray-900 text-sm mb-1">List for FREE</h4>
            <p className="text-xs text-gray-600 mb-3">No hidden charges. Only success, when you earn.</p>
            <button className="bg-primary text-white text-xs font-semibold py-2 px-4 rounded-lg w-full">
              Become a Seller
            </button>
            {/* Woman Image Placeholder */}
            <img 
              src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=150&q=80" 
              alt="Promo" 
              className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full opacity-50 object-cover mix-blend-multiply"
            />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white h-16 border-b border-gray-100 flex items-center justify-between px-6 shrink-0">
          <div className="flex-1 max-w-lg">
            <div className="relative group">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text"
                placeholder="Search for outfits, jewelry, brands..."
                className="w-full pl-10 pr-12 py-2 bg-gray-50 border-none rounded-lg text-sm focus:ring-1 focus:ring-primary outline-none transition-all"
              />
              <button className="absolute right-0 top-0 bottom-0 bg-primary text-white px-3 rounded-r-lg flex items-center justify-center">
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-5 ml-4">
            <button className="text-sm font-medium text-gray-600 hidden sm:block flex items-center gap-1">
              Become a Seller
            </button>
            <button className="relative text-gray-400 hover:text-gray-600">
              <MessageCircle className="w-6 h-6" />
            </button>
            <button className="relative text-gray-400 hover:text-gray-600">
              <Bell className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
            </button>
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=32&h=32&q=80" 
              alt="User" 
              className="w-8 h-8 rounded-full border border-gray-200"
            />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          <Outlet />
        </main>
        
        {/* Footer */}
        <footer className="bg-white border-t border-gray-100 py-6 px-8 mt-auto shrink-0 text-sm text-gray-500">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-2">
               <div className="w-6 h-6 bg-primary text-white rounded flex items-center justify-center font-bold text-xs">
                R
              </div>
              <span className="font-bold text-gray-900">RentFits</span>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-2">
              <div className="flex flex-col gap-1">
                <h5 className="font-bold text-gray-900 mb-1">COMPANY</h5>
                <a href="#" className="hover:text-primary">About Us</a>
                <a href="#" className="hover:text-primary">How It Works</a>
              </div>
              <div className="flex flex-col gap-1">
                <h5 className="font-bold text-gray-900 mb-1">SUPPORT</h5>
                <a href="#" className="hover:text-primary">Help Center</a>
                <a href="#" className="hover:text-primary">Contact Us</a>
              </div>
            </div>
            <div className="text-right">
              <p>© 2024 RentFits. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Layout;
