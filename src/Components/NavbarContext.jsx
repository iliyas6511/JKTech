import React, { createContext, useContext, useState, useCallback } from 'react';

const NavbarContext = createContext({
  navbarHeight: 0,
  setNavbarHeight: () => {},
});

export const NavbarProvider = ({ children }) => {
  const [navbarHeight, setNavbarHeight] = useState(0);

  const updateNavbarHeight = useCallback((height) => {
    setNavbarHeight(height);
  }, []);

  return (
    <NavbarContext.Provider value={{ navbarHeight, setNavbarHeight: updateNavbarHeight }}>
      {children}
    </NavbarContext.Provider>
  );
};

export const useNavbarHeight = () => {
  const context = useContext(NavbarContext);
  if (!context) {
    throw new Error('useNavbarHeight must be used within a NavbarProvider');
  }
  return context;
};

export default NavbarContext;