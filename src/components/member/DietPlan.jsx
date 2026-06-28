import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { 
  ClipboardDocumentListIcon,
  FireIcon,
  BeakerIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const DietPlan = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dietPlan, setDietPlan] = useState(null);
  const [activeDay, setActiveDay] = useState(0);

  useEffect(() => {
    fetchDietPlan();
  }, []);

  const fetchDietPlan = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setDietPlan({
        id: 1,
        title: 'Weight Loss Diet Plan',
        goal: 'Weight Loss',
        calorieGoal: 1800,
        waterGoal: 3000,
        createdBy: 'Trainer Ali',
        days: [
          {
            day: 'Monday',
            meals: {
              breakfast: {
                items: ['2 Boiled Eggs', '2 Brown Bread Slices', 'Green Tea'],
                calories: 350,
                time: '8:00 AM'
              },
              lunch: {
                items: ['150g Chicken Breast', 'Salad', 'Brown Rice'],
                calories: 450,
                time: '1:00 PM'
              },
              dinner: {
                items: ['Grilled Fish', 'Vegetables', 'Soup'],
                calories: 400,
                time: '7:00 PM'
              },
              snacks: {
                items: ['Apple', 'Almonds (10)'],
                calories: 150,
                time: '4:00 PM'
              }
            }
          },
          {
            day: 'Tuesday',
            meals: {
              breakfast: {
                items: ['Oatmeal with Berries', 'Honey', 'Coffee'],
                calories: 300,
                time: '8:00 AM'
              },
              lunch: {
                items: ['Turkey Sandwich', 'Green Salad', 'Yogurt'],
                calories: 450,
                time: '1:00 PM'
              },
              dinner: {
                items: ['Baked Salmon', 'Quinoa', 'Steamed Broccoli'],
                calories: 450,
                time: '7:00 PM'
              },
              snacks: {
                items: ['Banana', 'Peanut Butter'],
                calories: 200,
                time: '4:00 PM'
              }
            }
          },
          {
            day: 'Wednesday',
            meals: {
              breakfast: {
                items: ['Scrambled Eggs', 'Whole Wheat Toast', 'Orange Juice'],
                calories: 400,
                time: '8:00 AM'
              },
              lunch: {
                items: ['Chicken Salad', 'Whole Grain Bread', 'Fruit'],
                calories: 400,
                time: '1:00 PM'
              },
              dinner: {
                items: ['Lean Beef', 'Sweet Potato', 'Green Beans'],
                calories: 450,
                time: '7:00 PM'
              },
              snacks: {
                items: ['Greek Yogurt', 'Berries'],
                calories: 150,
                time: '4:00 PM'
              }
            }
          }
        ]
      });
    } catch (error) {
      toast.error('Failed to load diet plan');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!dietPlan) {
    return (
      <div className="text-center py-12">
        <ClipboardDocumentListIcon className="h-16 w-16 text-gray-400 mx-auto" />
        <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
          No Diet Plan Assigned
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          Your trainer hasn't assigned a diet plan yet.
        </p>
      </div>
    );
  }

  const currentDay = dietPlan.days[activeDay];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {dietPlan.title}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Created by {dietPlan.createdBy} • Goal: {dietPlan.goal}
          </p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-4 text-sm">
            <span className="text-gray-500 dark:text-gray-400">
              <FireIcon className="h-4 w-4 inline mr-1" />
              {dietPlan.calorieGoal} kcal
            </span>
            <span className="text-gray-500 dark:text-gray-400">
              <BeakerIcon className="h-4 w-4 inline mr-1" />
              {dietPlan.waterGoal} ml
            </span>
          </div>
        </div>
      </div>

      {/* Day Selector */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {dietPlan.days.map((day, index) => (
          <button
            key={index}
            onClick={() => setActiveDay(index)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              activeDay === index
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {day.day}
          </button>
        ))}
      </div>

      {/* Meals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(currentDay.meals).map(([mealType, meal]) => (
          <div key={mealType} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
            <div className={`p-3 ${
              mealType === 'breakfast' ? 'bg-yellow-50 dark:bg-yellow-900/20' :
              mealType === 'lunch' ? 'bg-green-50 dark:bg-green-900/20' :
              mealType === 'dinner' ? 'bg-purple-50 dark:bg-purple-900/20' :
              'bg-orange-50 dark:bg-orange-900/20'
            }`}>
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-gray-900 dark:text-white capitalize">
                  {mealType}
                </h3>
                <div className="flex items-center gap-2">
                  <ClockIcon className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-500 dark:text-gray-400">{meal.time}</span>
                </div>
              </div>
            </div>
            <div className="p-4">
              <ul className="space-y-2">
                {meal.items.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <CheckCircleIcon className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Calories</span>
                  <span className="font-medium text-gray-900 dark:text-white">{meal.calories} kcal</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Daily Summary */}
      <div className="mt-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Daily Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total Calories</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {Object.values(currentDay.meals).reduce((sum, meal) => sum + meal.calories, 0)} kcal
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Goal: {dietPlan.calorieGoal} kcal
            </p>
          </div>
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p className="text-sm text-gray-500 dark:text-gray-400">Water Intake</p>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              0 / {dietPlan.waterGoal} ml
            </p>
            <div className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-full mt-2">
              <div className="h-2 bg-blue-600 rounded-full" style={{ width: '0%' }} />
            </div>
          </div>
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p className="text-sm text-gray-500 dark:text-gray-400">Meals Completed</p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
              0 / {Object.keys(currentDay.meals).length}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              0% Complete
            </p>
          </div>
        </div>
      </div>

      {/* Daily Tips */}
      <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
        <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-2">
          💡 Daily Tip
        </h4>
        <p className="text-sm text-blue-700 dark:text-blue-300">
          Drink at least 8 glasses of water today and don't skip your meals. 
          Consistency is key to achieving your fitness goals!
        </p>
      </div>
    </div>
  );
};

export default DietPlan;