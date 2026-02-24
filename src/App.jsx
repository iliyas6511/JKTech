import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from "./Components/Navbar"
import Homepage from './Pages/Homepage'
import { NavbarProvider } from './Components/NavbarContext'
import Layout from './Components/Layout'
import { Route, Routes } from 'react-router-dom'
import AboutUsPage from './Pages/AboutUsPage'
import ContactUsPage from './Pages/ContactUsPage'
import ProductPage from './Pages/ProductPage'
import ScrollToTop from './Components/ScrollTop'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <NavbarProvider>
        <ScrollToTop />
      <Layout>
        {/* Your router or page content goes here */}
        {/* <Homepage /> */}
        
        {/* If using React Router */}
        
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/products" element={<ProductPage />} />
        </Routes>
       
      </Layout>
    </NavbarProvider>
    </>
  )
}

export default App
