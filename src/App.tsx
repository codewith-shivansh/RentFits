import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import MyListings from './pages/MyListings';
import AddNewListing from './pages/AddNewListing';
import PlaceholderPage from './pages/PlaceholderPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="listings" element={<MyListings />} />
          <Route path="listings/new" element={<AddNewListing />} />
          
          <Route path="orders" element={<PlaceholderPage title="My Orders" />} />
          <Route path="messages" element={<PlaceholderPage title="Messages" badge={3} />} />
          <Route path="wishlist" element={<PlaceholderPage title="Wishlist" />} />
          <Route path="earnings" element={<PlaceholderPage title="Earnings" />} />
          <Route path="settings" element={<PlaceholderPage title="Profile Settings" />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
