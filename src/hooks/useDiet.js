import { useState, useEffect } from 'react';
import { dietAPI } from '../api/diet';

export const useDiet = (memberId) => {
  const [dietPlan, setDietPlan] = useState(null);
  const [dietLog, setDietLog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (memberId) {
      fetchDietData();
    }
  }, [memberId]);

  const fetchDietData = async () => {
    try {
      setLoading(true);
      const [plan, log] = await Promise.all([
        dietAPI.getDietPlan(memberId),
        dietAPI.getTodayDietLog()
      ]);
      setDietPlan(plan);
      setDietLog(log);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateMealStatus = async (mealType, status) => {
    try {
      await dietAPI.updateMealStatus(dietLog.id, mealType, status);
      setDietLog(prev => ({
        ...prev,
        [mealType]: status
      }));
    } catch (err) {
      setError(err.message);
    }
  };

  return {
    dietPlan,
    dietLog,
    loading,
    error,
    updateMealStatus,
    refetch: fetchDietData
  };
};

export default useDiet;