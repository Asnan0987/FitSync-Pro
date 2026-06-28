import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { 
  FireIcon,
  CalendarIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  PlusCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const WorkoutPlans = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [workoutPlans, setWorkoutPlans] = useState([]);
  const [expandedPlan, setExpandedPlan] = useState(null);
  const [completedExercises, setCompletedExercises] = useState({});

  useEffect(() => {
    fetchWorkoutPlans();
  }, []);

  const fetchWorkoutPlans = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setWorkoutPlans([
        {
          id: 1,
          title: 'Chest & Triceps',
          day: 'Monday',
          description: 'Upper body push workout focusing on chest and triceps',
          exercises: [
            { name: 'Bench Press', sets: 4, reps: '10-12', rest: '60s' },
            { name: 'Incline Dumbbell Press', sets: 3, reps: '12-15', rest: '45s' },
            { name: 'Cable Crossovers', sets: 3, reps: '15', rest: '45s' },
            { name: 'Tricep Pushdowns', sets: 3, reps: '12-15', rest: '45s' },
            { name: 'Skull Crushers', sets: 3, reps: '10-12', rest: '60s' }
          ]
        },
        {
          id: 2,
          title: 'Back & Biceps',
          day: 'Tuesday',
          description: 'Upper body pull workout focusing on back and biceps',
          exercises: [
            { name: 'Pull Ups', sets: 4, reps: '8-10', rest: '60s' },
            { name: 'Barbell Rows', sets: 3, reps: '10-12', rest: '60s' },
            { name: 'Lat Pulldowns', sets: 3, reps: '12-15', rest: '45s' },
            { name: 'Bicep Curls', sets: 3, reps: '12-15', rest: '45s' },
            { name: 'Hammer Curls', sets: 3, reps: '10-12', rest: '45s' }
          ]
        },
        {
          id: 3,
          title: 'Legs & Shoulders',
          day: 'Wednesday',
          description: 'Lower body and shoulder workout',
          exercises: [
            { name: 'Squats', sets: 4, reps: '10-12', rest: '90s' },
            { name: 'Leg Press', sets: 3, reps: '15', rest: '60s' },
            { name: 'Leg Curls', sets: 3, reps: '15', rest: '45s' },
            { name: 'Shoulder Press', sets: 3, reps: '10-12', rest: '60s' },
            { name: 'Lateral Raises', sets: 3, reps: '15', rest: '45s' }
          ]
        }
      ]);
    } catch (error) {
      toast.error('Failed to load workout plans');
    } finally {
      setLoading(false);
    }
  };

  const toggleExercise = (planId, exerciseIndex) => {
    const key = `${planId}-${exerciseIndex}`;
    setCompletedExercises(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const toggleExpand = (planId) => {
    setExpandedPlan(expandedPlan === planId ? null : planId);
  };

  const getCompletionPercentage = (planId) => {
    const plan = workoutPlans.find(p => p.id === planId);
    if (!plan) return 0;
    
    const total = plan.exercises.length;
    const completed = plan.exercises.filter((_, index) => {
      const key = `${planId}-${index}`;
      return completedExercises[key];
    }).length;
    
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          My Workout Plans
        </h1>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {workoutPlans.length} plans available
        </span>
      </div>

      {/* Workout Plans */}
      <div className="space-y-4">
        {workoutPlans.map((plan) => {
          const percentage = getCompletionPercentage(plan.id);
          const isExpanded = expandedPlan === plan.id;
          
          return (
            <div key={plan.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
              {/* Plan Header */}
              <div 
                className="p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                onClick={() => toggleExpand(plan.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                        <FireIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {plan.title}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <CalendarIcon className="h-4 w-4" />
                            {plan.day}
                          </span>
                          <span className="flex items-center gap-1">
                            <ClockIcon className="h-4 w-4" />
                            {plan.exercises.length} exercises
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {percentage}% Complete
                      </div>
                      <div className="w-24 h-2 bg-gray-200 dark:bg-gray-600 rounded-full">
                        <div 
                          className="h-2 bg-blue-600 rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronUpIcon className="h-5 w-5 text-gray-400" />
                    ) : (
                      <ChevronDownIcon className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                </div>
              </div>

              {/* Plan Details */}
              {isExpanded && (
                <div className="border-t border-gray-200 dark:border-gray-700 p-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {plan.description}
                  </p>
                  
                  <div className="space-y-3">
                    {plan.exercises.map((exercise, index) => {
                      const key = `${plan.id}-${index}`;
                      const isCompleted = completedExercises[key];
                      
                      return (
                        <div 
                          key={index}
                          className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                            isCompleted 
                              ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                              : 'bg-gray-50 dark:bg-gray-700/50'
                          }`}
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => toggleExercise(plan.id, index)}
                                className="focus:outline-none"
                              >
                                {isCompleted ? (
                                  <CheckCircleIcon className="h-5 w-5 text-green-500" />
                                ) : (
                                  <PlusCircleIcon className="h-5 w-5 text-gray-400 hover:text-blue-500" />
                                )}
                              </button>
                              <div>
                                <p className={`font-medium ${
                                  isCompleted 
                                    ? 'text-green-600 dark:text-green-400'
                                    : 'text-gray-900 dark:text-white'
                                }`}>
                                  {exercise.name}
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                  {exercise.sets} sets × {exercise.reps} reps
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            Rest: {exercise.rest}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Overall Progress
                      </span>
                      <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                        {percentage}% Complete
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-full mt-2">
                      <div 
                        className="h-2 bg-blue-600 rounded-full transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {workoutPlans.length === 0 && (
        <div className="text-center py-12">
          <FireIcon className="h-16 w-16 text-gray-400 mx-auto" />
          <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
            No Workout Plans Assigned
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Your trainer hasn't assigned any workout plans yet.
          </p>
        </div>
      )}
    </div>
  );
};

export default WorkoutPlans;