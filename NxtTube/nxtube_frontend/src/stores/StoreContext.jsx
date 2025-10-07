import React, { createContext, useContext } from 'react';
import RootStore from './RootStore';


const StoreContext = createContext(null);

const rootStore = new RootStore();

export const StoreProvider = ({ children }) => {
  return (
    <StoreContext.Provider value={rootStore}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const store = useContext(StoreContext);
  
  if (!store) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  
  return store;
};

export default StoreContext;

