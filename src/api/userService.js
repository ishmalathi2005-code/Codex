import axiosClient from './axiosClient';
import { mockBackend } from './mockBackend';

export const userService = {
  getProfile: async () => {
    try {
      const response = await axiosClient.get('/user/profile');
      return response.data;
    } catch (error) {
      return mockBackend.getUser();
    }
  },

  updateProfile: async (data) => {
    try {
      const response = await axiosClient.put('/user/profile', data);
      return response.data;
    } catch (error) {
      return mockBackend.updateUser(data);
    }
  },

  login: async (email, password) => {
    try {
      const response = await axiosClient.post('/auth/login', { email, password });
      if (response.data.token) {
        localStorage.setItem('codex_token', response.data.token);
      }
      return response.data;
    } catch (error) {
      return mockBackend.login(email, password);
    }
  },

  register: async (name, email, role, experience) => {
    try {
      const response = await axiosClient.post('/auth/register', { name, email, role, experience });
      if (response.data.token) {
        localStorage.setItem('codex_token', response.data.token);
      }
      return response.data;
    } catch (error) {
      return mockBackend.register(name, email, role, experience);
    }
  },
};
