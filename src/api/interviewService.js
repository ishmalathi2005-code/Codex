import axiosClient from './axiosClient';
import { mockBackend } from './mockBackend';

export const interviewService = {
  getQuestions: async (type, tech, difficulty) => {
    try {
      const response = await axiosClient.get('/interview/questions', {
        params: { type, tech, difficulty },
      });
      return response.data;
    } catch (error) {
      console.log('Using mock interview questions');
      return mockBackend.getQuestions(type, tech, difficulty);
    }
  },

  submitInterview: async (sessionData) => {
    try {
      const response = await axiosClient.post('/interview/evaluate', sessionData);
      return response.data;
    } catch (error) {
      console.log('Using mock evaluation engine');
      return mockBackend.evaluateInterviewSession(sessionData);
    }
  },

  getHistory: async () => {
    try {
      const response = await axiosClient.get('/interview/history');
      return response.data;
    } catch (error) {
      return mockBackend.getHistory();
    }
  },

  getHistoryById: async (id) => {
    try {
      const response = await axiosClient.get(`/interview/history/${id}`);
      return response.data;
    } catch (error) {
      return mockBackend.getHistoryById(id);
    }
  },
};
