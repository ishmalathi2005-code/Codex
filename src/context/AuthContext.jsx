import React, { createContext, useContext, useState, useEffect } from 'react';
import { userService } from '../api/userService';
import { AI_MODELS } from '../components/ModelSelectorModal';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Active AI Model State
  const [activeModel, setActiveModel] = useState(() => {
    const saved = localStorage.getItem('codex_selected_model');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return AI_MODELS[0]; // Default: Gemini 1.5 Pro
  });

  const [persona, setPersona] = useState(() => localStorage.getItem('codex_persona') || 'strict_faang');
  const [strictness, setStrictness] = useState(() => localStorage.getItem('codex_strictness') || 'standard');
  const [isModelModalOpen, setIsModelModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('codex_selected_model', JSON.stringify(activeModel));
  }, [activeModel]);

  useEffect(() => {
    localStorage.setItem('codex_persona', persona);
  }, [persona]);

  useEffect(() => {
    localStorage.setItem('codex_strictness', strictness);
  }, [strictness]);

  useEffect(() => {
    const loadInitialUser = async () => {
      try {
        const profile = await userService.getProfile();
        setUser(profile);
      } catch (err) {
        console.error('Error fetching user profile:', err);
      } finally {
        setLoading(false);
      }
    };
    loadInitialUser();
  }, []);

  const loginUser = async (email, password) => {
    const res = await userService.login(email, password);
    setUser(res.user);
    return res;
  };

  const registerUser = async (name, email, role, experience) => {
    const res = await userService.register(name, email, role, experience);
    setUser(res.user);
    return res;
  };

  const updateUserProfile = async (updatedData) => {
    const res = await userService.updateProfile(updatedData);
    setUser(res);
    return res;
  };

  const logoutUser = () => {
    localStorage.removeItem('codex_token');
    setUser(null);
  };

  const refreshProfile = async () => {
    const res = await userService.getProfile();
    setUser(res);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loginUser,
        registerUser,
        updateUserProfile,
        logoutUser,
        refreshProfile,
        isAuthenticated: !!user,
        activeModel,
        setActiveModel,
        persona,
        setPersona,
        strictness,
        setStrictness,
        isModelModalOpen,
        setIsModelModalOpen,
        openModelModal: () => setIsModelModalOpen(true),
        closeModelModal: () => setIsModelModalOpen(false),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

