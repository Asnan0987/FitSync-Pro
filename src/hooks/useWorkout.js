import { useState, useEffect } from 'react';
import api from '../api';

export const useWorkout = (memberId) => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (memberId) {
      fetchWorkouts();
    }
  }, [memberId]);

  const fetchWorkouts = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/workouts/${memberId}`);
      setWorkouts(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const completeWorkout = async (workoutId) => {
    try {
      await api.post(`/workouts/${workoutId}/complete`);
      setWorkouts(prev => prev.map(w => 
        w.id === workoutId ? { ...w, completed: true } : w
      ));
    } catch (err) {
      setError(err.message);
    }
  };

  return {
    workouts,
    loading,
    error,
    completeWorkout,
    refetch: fetchWorkouts
  };
};

export default useWorkout;