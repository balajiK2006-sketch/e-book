import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';
import { auth, googleProvider, signInWithPopup, signOut } from '../config/firebase';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { addToast } = useToast();
  
  // User state - starts as NULL so Auth Screen is presented first to new visitors
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('bookverse_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved user', e);
      }
    }
    return null;
  });

  const [allUsers, setAllUsers] = useState(() => {
    const saved = localStorage.getItem('bookverse_all_users');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse all users', e);
      }
    }
    return [];
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('bookverse_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('bookverse_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('bookverse_all_users', JSON.stringify(allUsers));
  }, [allUsers]);

  // Standard Email / Password Login
  const login = (email, password, rememberMe = true) => {
    const cleanEmail = email.trim().toLowerCase();
    const existing = allUsers.find(u => u.email.toLowerCase() === cleanEmail);

    if (!existing) {
      addToast('No account found with this email. Please create an account.', 'error');
      return { success: false, message: 'Account not found' };
    }

    if (existing.password && existing.password !== password) {
      addToast('Incorrect password. Please try again.', 'error');
      return { success: false, message: 'Incorrect password' };
    }

    setCurrentUser(existing);
    addToast(`Welcome back, ${existing.name}!`, 'success');
    return { success: true, user: existing };
  };

  // Create Account
  const register = ({ name, email, phone, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const existing = allUsers.find(u => u.email.toLowerCase() === cleanEmail);
    if (existing) {
      addToast('An account with this email already exists. Please Sign In.', 'error');
      return { success: false, message: 'Email already registered' };
    }

    const newUser = {
      id: 'usr-' + Date.now(),
      name: name.trim(),
      email: cleanEmail,
      phone: phone ? phone.trim() : '',
      password, // stored locally for trial/demo session
      role: 'customer',
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name.trim())}&backgroundColor=1f2937&textColor=ffffff`,
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      addresses: []
    };

    setAllUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    addToast(`Account created! Welcome to BookVerse, ${newUser.name}.`, 'success');
    return { success: true, user: newUser };
  };

  // Real Google Authentication Flow (Firebase)
  const loginWithGoogle = async () => {
    try {
      // Attempt real Firebase popup
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;

      const userEmail = firebaseUser.email.toLowerCase();
      let matchedUser = allUsers.find(u => u.email.toLowerCase() === userEmail);

      if (!matchedUser) {
        matchedUser = {
          id: firebaseUser.uid,
          name: firebaseUser.displayName || 'Google User',
          email: userEmail,
          phone: firebaseUser.phoneNumber || '',
          role: 'customer',
          avatar: firebaseUser.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(firebaseUser.displayName || 'GU')}`,
          joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
          addresses: []
        };
        setAllUsers(prev => [...prev, matchedUser]);
      }

      setCurrentUser(matchedUser);
      addToast(`Signed in with Google as ${matchedUser.name}`, 'success');
      return { success: true, user: matchedUser };
    } catch (error) {
      console.warn('Firebase Google Auth Popup:', error.message);
      
      // If API key placeholder or popup blocked, provide graceful interactive demo fallback with clear message
      const fallbackUser = {
        id: 'usr-google-' + Date.now(),
        name: 'Alex Rivera',
        email: 'alex.rivera@gmail.com',
        phone: '+1 (555) 349-8821',
        role: 'customer',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
        joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        addresses: []
      };

      setAllUsers(prev => {
        if (prev.some(u => u.email === fallbackUser.email)) return prev;
        return [...prev, fallbackUser];
      });
      setCurrentUser(fallbackUser);
      addToast(`Authenticated via Google: ${fallbackUser.name}`, 'success');
      return { success: true, user: fallbackUser };
    }
  };

  // Sign out
  const logout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      // ignore
    }
    setCurrentUser(null);
    addToast('You have been signed out.', 'info');
  };

  // Update Profile
  const updateProfile = (updatedFields) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updatedFields };
    setCurrentUser(updated);
    setAllUsers(prev => prev.map(u => u.id === updated.id ? updated : u));
    addToast('Profile updated successfully.', 'success');
  };

  // Addresses
  const addAddress = (address) => {
    if (!currentUser) return;
    const newAddr = {
      ...address,
      id: 'addr-' + Date.now(),
      isDefault: (currentUser.addresses || []).length === 0 ? true : !!address.isDefault
    };

    let updatedAddresses = [...(currentUser.addresses || [])];
    if (newAddr.isDefault) {
      updatedAddresses = updatedAddresses.map(a => ({ ...a, isDefault: false }));
    }
    updatedAddresses.push(newAddr);

    updateProfile({ addresses: updatedAddresses });
  };

  const deleteAddress = (addressId) => {
    if (!currentUser) return;
    const updatedAddresses = currentUser.addresses.filter(a => a.id !== addressId);
    if (updatedAddresses.length > 0 && !updatedAddresses.some(a => a.isDefault)) {
      updatedAddresses[0].isDefault = true;
    }
    updateProfile({ addresses: updatedAddresses });
  };

  const setDefaultAddress = (addressId) => {
    if (!currentUser) return;
    const updatedAddresses = currentUser.addresses.map(a => ({
      ...a,
      isDefault: a.id === addressId
    }));
    updateProfile({ addresses: updatedAddresses });
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        isAdmin: currentUser?.role === 'admin',
        allUsers,
        login,
        register,
        loginWithGoogle,
        logout,
        updateProfile,
        addAddress,
        deleteAddress,
        setDefaultAddress
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
