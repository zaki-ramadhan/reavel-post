import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import { Toaster } from 'react-hot-toast';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position='top-center'
          toastOptions={{ 
            style: {
              // fontSize: '14px',
              paddingRight: 2,
              backgroundColor: '#10141e',
              borderRadius: 99,
              border: '1.5px solid #20252E',
              fontFamily: "Inter, DM Sans, sans-serif",
              color: 'white',
              userSelect: 'none'
            },
            className: "text-sm",
           }}
        />
    </BrowserRouter>
  </StrictMode>,
)
