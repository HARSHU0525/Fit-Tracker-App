import React, { createContext, useContext, useState, useEffect } from 'react';

import { useAuth } from '../../contexts/AuthContext';

const NavigationContext = createContext();

export const useNavigation = () => {
  const auth = useAuth();
  
  return {
    user: auth?.user,
    isAuthenticated: auth?.isAuthenticated,
    loading: auth?.loading,
    handleLogin: async (userData, token) => {
      // This is now handled by the AuthContext
      console.warn('handleLogin from NavigationStateManager is deprecated. Use signIn from AuthContext instead.');
    },
    handleLogout: async () => {
      return await auth?.signOut();
    },
    setIsLoading: () => {
      console.warn('setIsLoading from NavigationStateManager is deprecated. Use AuthContext loading state instead.');
    }
  };
};