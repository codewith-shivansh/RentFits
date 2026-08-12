import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export type ListingStatus = 'Active' | 'Pending' | 'Draft';

export interface Listing {
  id: string;
  title: string;
  price: number;
  duration: string;
  image: string;
  bookings: number;
  status: ListingStatus;
  category: string;
  brand: string;
  size: string;
  condition: string;
  description: string;
}

interface ListingContextType {
  listings: Listing[];
  addListing: (listing: Listing) => void;
}

const initialListings: Listing[] = [
  {
    id: '1',
    title: 'Pink Embroidered Lehenga',
    price: 499,
    duration: '3 Days',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=200&h=200',
    bookings: 32,
    status: 'Active',
    category: 'Lehenga',
    brand: 'Manish Malhotra',
    size: 'M',
    condition: 'Like New',
    description: 'Beautiful pink embroidered lehenga.',
  },
  {
    id: '2',
    title: 'Polki Necklace Set',
    price: 299,
    duration: '3 Days',
    image: 'https://images.unsplash.com/photo-1599643478524-fb66f70a00d8?auto=format&fit=crop&q=80&w=200&h=200',
    bookings: 28,
    status: 'Active',
    category: 'Jewelry',
    brand: 'Tanishq',
    size: 'One Size',
    condition: 'Excellent',
    description: 'Stunning Polki necklace set.',
  },
  {
    id: '3',
    title: 'Black Georgette Gown',
    price: 449,
    duration: '3 Days',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=200&h=200',
    bookings: 18,
    status: 'Active',
    category: 'Gown',
    brand: 'Sabyasachi',
    size: 'S',
    condition: 'Good',
    description: 'Elegant black gown.',
  }
];

const ListingContext = createContext<ListingContextType | undefined>(undefined);

export const ListingProvider = ({ children }: { children: ReactNode }) => {
  const [listings, setListings] = useState<Listing[]>(initialListings);

  const addListing = (listing: Listing) => {
    setListings(prev => [listing, ...prev]);
  };

  return (
    <ListingContext.Provider value={{ listings, addListing }}>
      {children}
    </ListingContext.Provider>
  );
};

export const useListings = () => {
  const context = useContext(ListingContext);
  if (!context) {
    throw new Error('useListings must be used within a ListingProvider');
  }
  return context;
};
