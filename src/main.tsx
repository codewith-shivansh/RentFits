import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { ListingProvider } from './context/ListingContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ListingProvider>
      <App />
    </ListingProvider>
  </StrictMode>,
)
