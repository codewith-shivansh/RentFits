import { useListings } from '../context/ListingContext';
import { Link } from 'react-router-dom';
import { FileText, ShoppingBag, IndianRupee } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const Dashboard = () => {
  const { listings } = useListings();

  const stats = [
    { title: 'Active Listings', value: '24', increase: '+12%', icon: FileText, color: 'text-green-500', bg: 'bg-green-50' },
    { title: 'Pending Listings', value: '5', increase: '+2', icon: FileText, color: 'text-orange-500', bg: 'bg-orange-50' },
    { title: 'Total Orders', value: '46', increase: '+18%', icon: ShoppingBag, color: 'text-blue-500', bg: 'bg-blue-50' },
    { title: 'Total Earnings', value: '₹48,320', increase: '+15%', icon: IndianRupee, color: 'text-green-600', bg: 'bg-green-100' },
  ];

  const recentOrders = [
    { id: 1, user: 'Neha Verma', item: 'Pink Lehenga', price: 499, status: 'Delivered', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=100&q=80' },
    { id: 2, user: 'Ananya Singh', item: 'Polki Necklace', price: 299, status: 'Shipped', img: 'https://images.unsplash.com/photo-1599643478524-fb66f70a00d8?w=100&q=80' },
    { id: 3, user: 'Priya Mehta', item: 'Black Gown', price: 449, status: 'Confirmed', img: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=100&q=80' },
    { id: 4, user: 'Kundan Verma', item: 'Men\'s Sherwani', price: 599, status: 'Pending', img: 'https://images.unsplash.com/photo-1606510344403-516104276709?w=100&q=80' },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Delivered': return 'text-green-600 bg-green-50';
      case 'Shipped': return 'text-blue-600 bg-blue-50';
      case 'Confirmed': return 'text-purple-600 bg-purple-50';
      case 'Pending': return 'text-orange-600 bg-orange-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, Pavan! 👋</h1>
        <p className="text-gray-500 text-sm mt-1">Here's what's happening with your store today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between">
            <h3 className="text-gray-500 text-sm font-medium">{stat.title}</h3>
            <div className="mt-2 flex items-end justify-between">
              <div>
                <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
                <span className="ml-2 text-xs font-semibold text-green-500">{stat.increase}</span>
              </div>
              <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", stat.bg, stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performing Listings */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-gray-50 flex justify-between items-center">
            <h3 className="font-bold text-gray-900">Top Performing Listings</h3>
            <Link to="/listings" className="text-sm font-semibold text-primary hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-gray-50">
            {listings.slice(0, 3).map((item) => (
              <div key={item.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.title} className="w-14 h-14 rounded-lg object-cover" />
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">{item.title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">₹{item.price} / {item.duration}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 mb-1">Bookings</p>
                  <p className="font-bold text-gray-900">{item.bookings}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-gray-50 flex justify-between items-center">
            <h3 className="font-bold text-gray-900">Recent Orders</h3>
            <Link to="/orders" className="text-sm font-semibold text-primary hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentOrders.map((order) => (
              <div key={order.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <img src={order.img} alt={order.item} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">{order.user}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{order.item}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <span className="font-semibold text-gray-900">₹{order.price}</span>
                  <span className={cn("px-2.5 py-1 rounded-full text-xs font-semibold", getStatusColor(order.status))}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
