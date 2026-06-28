import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeftIcon,
  UserIcon,
  ChartBarIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  FireIcon,
  ScaleIcon,
  PlusCircleIcon,
  PencilIcon
} from '@heroicons/react/24/outline';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title, 
  Tooltip, 
  Legend,
  ArcElement
} from 'chart.js';
import toast from 'react-hot-toast';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title, 
  Tooltip, 
  Legend,
  ArcElement
);

const MemberProgress = () => {
  const { memberId } = useParams();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [member, setMember] = useState(null);
  const [progressData, setProgressData] = useState([]);
  const [workoutData, setWorkoutData] = useState([]);
  const [dietCompliance, setDietCompliance] = useState([]);
  const [showAddProgress, setShowAddProgress] = useState(false);
  const [formData, setFormData] = useState({
    weight: '',
    bodyFat: '',
    chestSize: '',
    armSize: '',
    waistSize: ''
  });

  useEffect(() => {
    fetchMemberData();
    fetchProgressData();
    fetchWorkoutData();
    fetchDietCompliance();
  }, [memberId]);

  const fetchMemberData = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setMember({
        id: parseInt(memberId),
        name: 'Ahmed Raza',
        email: 'ahmed@example.com',
        phone: '+1 234 567 8900',
        joinDate: '2024-01-15',
        goal: 'Weight Loss',
        currentWeight: 82,
        targetWeight: 75,
        height: 175,
        age: 28
      });
    } catch (error) {
      toast.error('Failed to load member data');
    }
  };

  const fetchProgressData = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setProgressData([
        { date: 'Week 1', weight: 90, bodyFat: 25, chest: 42, arms: 14, waist: 34 },
        { date: 'Week 2', weight: 88, bodyFat: 24, chest: 42.5, arms: 14.5, waist: 33.5 },
        { date: 'Week 3', weight: 86, bodyFat: 23, chest: 43, arms: 14.8, waist: 33 },
        { date: 'Week 4', weight: 84, bodyFat: 22, chest: 43.5, arms: 15, waist: 32.5 },
        { date: 'Week 5', weight: 82, bodyFat: 21, chest: 44, arms: 15.2, waist: 32 }
      ]);
    } catch (error) {
      console.error('Error fetching progress data:', error);
    }
  };

  const fetchWorkoutData = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setWorkoutData([
        { name: 'Chest & Triceps', completion: 85, date: '2024-01-19' },
        { name: 'Back & Biceps', completion: 70, date: '2024-01-18' },
        { name: 'Legs & Shoulders', completion: 90, date: '2024-01-17' },
        { name: 'Cardio', completion: 60, date: '2024-01-16' },
        { name: 'Full Body', completion: 95, date: '2024-01-15' }
      ]);
    } catch (error) {
      console.error('Error fetching workout data:', error);
    }
  };

  const fetchDietCompliance = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setDietCompliance([
        { day: 'Mon', score: 90 },
        { day: 'Tue', score: 85 },
        { day: 'Wed', score: 95 },
        { day: 'Thu', score: 70 },
        { day: 'Fri', score: 88 },
        { day: 'Sat', score: 92 },
        { day: 'Sun', score: 85 }
      ]);
    } catch (error) {
      console.error('Error fetching diet compliance:', error);
    }
  };

  const handleAddProgress = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Progress entry added successfully!');
      setShowAddProgress(false);
      setFormData({ weight: '', bodyFat: '', chestSize: '', armSize: '', waistSize: '' });
      fetchProgressData();
    } catch (error) {
      toast.error('Failed to add progress entry');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Chart configurations
  const weightChartData = {
    labels: progressData.map(d => d.date),
    datasets: [
      {
        label: 'Weight (kg)',
        data: progressData.map(d => d.weight),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Body Fat (%)',
        data: progressData.map(d => d.bodyFat),
        borderColor: 'rgb(139, 92, 246)',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const measurementsChartData = {
    labels: progressData.map(d => d.date),
    datasets: [
      {
        label: 'Chest (inches)',
        data: progressData.map(d => d.chest),
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Arms (inches)',
        data: progressData.map(d => d.arms),
        borderColor: 'rgb(245, 158, 11)',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Waist (inches)',
        data: progressData.map(d => d.waist),
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const workoutChartData = {
    labels: workoutData.map(w => w.name),
    datasets: [
      {
        label: 'Completion (%)',
        data: workoutData.map(w => w.completion),
        backgroundColor: ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444'],
        borderRadius: 4
      }
    ]
  };

  const dietChartData = {
    labels: dietCompliance.map(d => d.day),
    datasets: [
      {
        label: 'Compliance (%)',
        data: dietCompliance.map(d => d.score),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderRadius: 4
      }
    ]
  };

  const latest = progressData[progressData.length - 1];
  const first = progressData[0];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link
          to="/trainer/members"
          className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          <ArrowLeftIcon className="h-6 w-6" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {member?.name}'s Progress
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Goal: {member?.goal} • Member since {member?.joinDate}
          </p>
        </div>
        <button
          onClick={() => setShowAddProgress(true)}
          className="ml-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <PlusCircleIcon className="h-5 w-5" />
          Add Progress
        </button>
      </div>

      {/* Member Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Current Weight</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{latest?.weight || '-'} kg</p>
          {first && latest && (
            <p className={`text-xs ${latest.weight < first.weight ? 'text-green-500' : 'text-red-500'}`}>
              {latest.weight < first.weight ? '↓' : '↑'} {Math.abs(latest.weight - first.weight).toFixed(1)} kg
            </p>
          )}
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Body Fat</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{latest?.bodyFat || '-'}%</p>
          {first && latest && (
            <p className={`text-xs ${latest.bodyFat < first.bodyFat ? 'text-green-500' : 'text-red-500'}`}>
              {latest.bodyFat < first.bodyFat ? '↓' : '↑'} {Math.abs(latest.bodyFat - first.bodyFat).toFixed(1)}%
            </p>
          )}
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Progress</p>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {first && latest ? Math.round(((first.weight - latest.weight) / first.weight) * 100) : 0}%
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Towards goal</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">BMI</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {member?.height && latest?.weight 
              ? (latest.weight / ((member.height/100) ** 2)).toFixed(1)
              : '-'}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Healthy range: 18.5 - 24.9</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Weight & Body Fat Progress
          </h3>
          <Line 
            data={weightChartData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'top',
                }
              },
              scales: {
                y: {
                  beginAtZero: false,
                  grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                  }
                },
                x: {
                  grid: {
                    display: false
                  }
                }
              }
            }}
          />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Body Measurements
          </h3>
          <Line 
            data={measurementsChartData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'top',
                }
              },
              scales: {
                y: {
                  beginAtZero: false,
                  grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                  }
                },
                x: {
                  grid: {
                    display: false
                  }
                }
              }
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Workout Completion
          </h3>
          <Bar 
            data={workoutChartData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  display: false
                }
              },
              scales: {
                y: {
                  beginAtZero: true,
                  max: 100,
                  grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                  }
                },
                x: {
                  grid: {
                    display: false
                  }
                }
              }
            }}
          />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Diet Compliance (Weekly)
          </h3>
          <Bar 
            data={dietChartData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  display: false
                }
              },
              scales: {
                y: {
                  beginAtZero: true,
                  max: 100,
                  grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                  }
                },
                x: {
                  grid: {
                    display: false
                  }
                }
              }
            }}
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            to={`/trainer/create-workout`}
            className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
          >
            <FireIcon className="h-6 w-6 text-blue-600 mx-auto" />
            <p className="text-sm font-medium text-blue-600 mt-2">Create Workout</p>
          </Link>
          <Link
            to={`/trainer/create-diet`}
            className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg text-center hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
          >
            <CheckCircleIcon className="h-6 w-6 text-green-600 mx-auto" />
            <p className="text-sm font-medium text-green-600 mt-2">Create Diet</p>
          </Link>
          <button
            onClick={() => toast.success('Message sent!')}
            className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-center hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
          >
            <UserIcon className="h-6 w-6 text-purple-600 mx-auto" />
            <p className="text-sm font-medium text-purple-600 mt-2">Send Message</p>
          </button>
          <button
            onClick={() => setShowAddProgress(true)}
            className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg text-center hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors"
          >
            <PlusCircleIcon className="h-6 w-6 text-orange-600 mx-auto" />
            <p className="text-sm font-medium text-orange-600 mt-2">Add Progress</p>
          </button>
        </div>
      </div>

      {/* Add Progress Modal */}
      {showAddProgress && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Add Progress Entry
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  value={formData.weight}
                  onChange={(e) => setFormData({...formData, weight: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Enter weight"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Body Fat (%)
                </label>
                <input
                  type="number"
                  value={formData.bodyFat}
                  onChange={(e) => setFormData({...formData, bodyFat: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Enter body fat"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Chest Size (inches)
                </label>
                <input
                  type="number"
                  value={formData.chestSize}
                  onChange={(e) => setFormData({...formData, chestSize: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Enter chest size"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Arm Size (inches)
                </label>
                <input
                  type="number"
                  value={formData.armSize}
                  onChange={(e) => setFormData({...formData, armSize: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Enter arm size"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Waist Size (inches)
                </label>
                <input
                  type="number"
                  value={formData.waistSize}
                  onChange={(e) => setFormData({...formData, waistSize: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Enter waist size"
                />
              </div>
            </div>
            <div className="flex gap-4 mt-6">
              <button
                onClick={handleAddProgress}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Entry
              </button>
              <button
                onClick={() => {
                  setShowAddProgress(false);
                  setFormData({ weight: '', bodyFat: '', chestSize: '', armSize: '', waistSize: '' });
                }}
                className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MemberProgress;