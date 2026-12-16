import React, { createContext, useContext, useState } from 'react';

interface NavigationContextType {
  currentPage: string;
  navigateTo: (page: string, data?: any) => void;
  navigationData: any;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('home');
  const [navigationData, setNavigationData] = useState<any>(null);

  const navigateTo = (page: string, data?: any) => {
    setCurrentPage(page);
    if (data) {
      setNavigationData(data);
    }
  };

  return (
    <NavigationContext.Provider value={{ currentPage, navigateTo, navigationData }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};
