import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { dietAPI } from '../../api/diet';
import { 
  CheckCircleIcon, 
  XCircleIcon, 
  PlusIcon,
  CameraIcon,
  FireIcon,
  BeakerIcon  // ✅ Using BeakerIcon instead
} from '@heroicons/react/24/outline';
import ProgressBar from '../shared/ProgressBar';
import toast from 'react-hot-toast';

const DailyDietTracker = () => {
  const { user } = useAuth();
  const [dietPlan, setDietPlan] = useState(null);
  const [dietLog, setDietLog] = useState(null);
  const [waterIntake, setWaterIntake] = useState(0);
  const [loading, setLoading] = useState(true);
  const [mealPhoto, setMealPhoto] = useState(null);

  useEffect(() => {
    fetchDietData();
  }, []);

  const fetchDietData = async () => {
    try {
      const [plan, log] = await Promise.all([
        dietAPI.getDietPlan(user.id),
        dietAPI.getTodayDietLog()
      ]);
      setDietPlan(plan);
      setDietLog(log);
      setWaterIntake(log?.waterIntake || 0);
    } catch (error) {
      console.error('Error fetching diet data:', error);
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
      toast.success(`${mealType} updated successfully!`);
    } catch (error) {
      toast.error('Failed to update meal status');
    }
  };

  const handleWaterIntake = async (amount) => {
    try {
      const newTotal = waterIntake + amount;
      await dietAPI.updateWaterIntake(dietLog.id, newTotal);
      setWaterIntake(newTotal);
      toast.success(`Added ${amount}ml water`);
    } catch (error) {
      toast.error('Failed to update water intake');
    }
  };

  const handlePhotoUpload = async (file) => {
    try {
      await dietAPI.uploadMealPhoto(dietLog.id, file);
      toast.success('Meal photo uploaded successfully!');
    } catch (error) {
      toast.error('Failed to upload photo');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const waterProgress = dietPlan?.water_goal ? (waterIntake / dietPlan.water_goal) * 100 : 0;
  const totalCalories = dietPlan?.calorie_goal || 2000;

  const getMealStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'partial': return 'bg-yellow-500';
      case 'skipped': return 'bg-red-500';
      default: return 'bg-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Daily Diet Tracker
        </h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </span>
        </div>
      </div>

      {/* Diet Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3">
            <FireIcon className="h-8 w-8 text-orange-500" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Calories</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {totalCalories} kcal
              </p>
              <p className="text-xs text-gray-500">Daily goal</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3">
            <BeakerIcon className="h-8 w-8 text-blue-500" />  {/* ✅ Fixed */}
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Water Intake</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {waterIntake}ml
              </p>
              <p className="text-xs text-gray-500">Goal: {dietPlan?.water_goal}ml</p>
            </div>
          </div>
          <ProgressBar percentage={waterProgress} color="blue" />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3">
            <CheckCircleIcon className="h-8 w-8 text-green-500" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Diet Score</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {dietLog?.diet_score || 0}%
              </p>
              <p className="text-xs text-gray-500">Compliance rate</p>
            </div>
          </div>
          <ProgressBar percentage={dietLog?.diet_score || 0} color="green" />
        </div>
      </div>

      {/* Meals - Keep the rest of the code the same */}
      {/* ... (the meal sections remain unchanged) ... */}
      
      {/* Water Intake */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Water Intake Tracker
          </h3>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {waterIntake}ml / {dietPlan?.water_goal || 3000}ml
          </div>
        </div>
        <ProgressBar percentage={waterProgress} color="blue" />
        <div className="flex gap-2 mt-4 flex-wrap">
          <button
            onClick={() => handleWaterIntake(250)}
            className="px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800"
          >
            +250ml
          </button>
          <button
            onClick={() => handleWaterIntake(500)}
            className="px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800"
          >
            +500ml
          </button>
          <button
            onClick={() => handleWaterIntake(1000)}
            className="px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800"
          >
            +1L
          </button>
          <button
            onClick={() => setWaterIntake(0)}
            className="px-4 py-2 bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300 rounded-lg hover:bg-red-200 dark:hover:bg-red-800"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default DailyDietTracker;