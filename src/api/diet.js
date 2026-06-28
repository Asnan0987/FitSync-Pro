import api from './index';

export const dietAPI = {
  // Get member's diet plan
  getDietPlan: async (memberId) => {
    const response = await api.get(`/diet-plans/${memberId}`);
    return response.data;
  },

  // Get today's diet log
  getTodayDietLog: async () => {
    const response = await api.get('/diet-logs/today');
    return response.data;
  },

  // Log daily diet
  logDiet: async (data) => {
    const response = await api.post('/diet-logs', data);
    return response.data;
  },

  // Update meal status
  updateMealStatus: async (logId, mealType, status) => {
    const response = await api.patch(`/diet-logs/${logId}`, {
      mealType,
      status
    });
    return response.data;
  },

  // Get diet analytics
  getDietAnalytics: async (memberId) => {
    const response = await api.get(`/diet-analytics/${memberId}`);
    return response.data;
  },

  // Upload meal photo
  uploadMealPhoto: async (logId, file) => {
    const formData = new FormData();
    formData.append('photo', file);
    const response = await api.post(`/diet-logs/${logId}/photo`, formData);
    return response.data;
  },

  // Trainer: Create diet plan
  createDietPlan: async (data) => {
    const response = await api.post('/diet-plans', data);
    return response.data;
  },

  // Trainer: Update diet plan
  updateDietPlan: async (id, data) => {
    const response = await api.put(`/diet-plans/${id}`, data);
    return response.data;
  }
};