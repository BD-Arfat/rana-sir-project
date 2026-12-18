import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router-dom'
import { router } from './Routers.jsx'
import ScrollToTop from './ScrollToTop/ScrollToTop.jsx'
import SocialMedia from './ScrollToTop/SocialMedia.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ScrollToTop></ScrollToTop>
    <SocialMedia/>
    <RouterProvider router={router}>

    </RouterProvider>
  </StrictMode>,
)
