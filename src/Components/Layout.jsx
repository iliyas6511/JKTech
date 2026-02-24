import React from 'react';
import Navbar from './Navbar';
import { useNavbarHeight } from './NavbarContext';
import Footer from './Footer';

const Layout = ({ children }) => {
  const { navbarHeight } = useNavbarHeight();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Fixed Navbar */}
      <Navbar />
      
      {/* Main Content - Dynamically positioned below navbar */}
      <main 
        className="flex-1 transition-all duration-300"
        style={{ 
          paddingTop: navbarHeight ? `${navbarHeight}px` : '0px' 
        }}
      >
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default Layout;