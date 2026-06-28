import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { 
  UserIcon, 
  CalendarIcon, 
  ChartBarIcon,
  CreditCardIcon,
  FireIcon,
  TrophyIcon,
  ClockIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import StatCard from '../shared/StatCard';
import ChartCard from '../shared/ChartCard';
import ProgressBar from '../shared/ProgressBar';
import { dietAPI } from '../../api/diet';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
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

const MemberDashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [todayDiet, setTodayDiet] = useState(null);

  useEffect(() => {
    fetchDashboardData();
    fetchTodayDiet();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Simulated API call - replace with actual API
      const data = {
        membership: {
          plan: 'Premium',
          expires: '2024-12-31',
          remainingDays: 30,
          status: 'Active'
        },
        stats: {
          totalWorkouts: 24,
          streak: 12,
          attendance: 85,
          weightProgress: 6
        },
        progress: {
          weight: [90, 88, 86, 84, 82],
          weeks: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5']
        },
        upcoming: [
          { type: 'workout', title: 'Chest Day', time: 'Tomorrow 10:00 AM' },
          { type: 'trainer', title: 'Session with Coach Ali', time: 'Friday 2:00 PM' },
          { type: 'payment', title: 'Membership Renewal', time: 'Due in 30 days' }
        ]
      };
      setDashboardData(data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTodayDiet = async () => {
    try {
      const data = await dietAPI.getTodayDietLog();
      setTodayDiet(data);
    } catch (error) {
      console.error('Error fetching today\'s diet:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const weightChartData = {
    labels: dashboardData?.progress.weeks || [],
    datasets: [
      {
        label: 'Weight (kg)',
        data: dashboardData?.progress.weight || [],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const activityChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Workouts',
        data: [3, 5, 4, 2, 6, 1, 4],
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderRadius: 8
      }
    ]
  };

  const goalProgressData = {
    labels: ['Weight Loss', 'Muscle Gain', 'Cardio'],
    datasets: [
      {
        data: [75, 60, 90],
        backgroundColor: ['#3B82F6', '#8B5CF6', '#10B981'],
        borderWidth: 0
      }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold">Welcome back, {user?.name}!</h1>
        <p className="text-blue-100 mt-1">Here's your fitness summary for today</p>
        <div className="flex flex-wrap gap-4 mt-4">
          <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
            <TrophyIcon className="h-5 w-5" />
            <span>Current Streak: {dashboardData?.stats.streak} days</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
            <FireIcon className="h-5 w-5" />
            <span>Calories Burned: 450 kcal</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Current Weight"
          value="82 kg"
          icon={UserIcon}
          trend="down"
          percentage={6}
          color="blue"
        />
        <StatCard
          title="Attendance"
          value={`${dashboardData?.stats.attendance}%`}
          icon={CalendarIcon}
          trend="up"
          percentage={5}
          color="green"
        />
        <StatCard
          title="Workouts Completed"
          value={dashboardData?.stats.totalWorkouts}
          icon={ChartBarIcon}
          trend="up"
          percentage={12}
          color="purple"
        />
        <StatCard
          title="Membership"
          value={dashboardData?.membership.plan}
          icon={CreditCardIcon}
          subtitle={`${dashboardData?.membership.remainingDays} days remaining`}
          color="orange"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Weight Progress">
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
        </ChartCard>

        <ChartCard title="Weekly Activity">
          <Bar 
            data={activityChartData}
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
        </ChartCard>
      </div>

      {/* Diet Progress */}
      {todayDiet && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Today's Diet Progress
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Breakfast</h3>
              <div className="flex items-center justify-between mt-2">
                <span className="text-lg font-bold text-green-600 dark:text-green-400">100%</span>
                <CheckCircleIcon className="h-6 w-6 text-green-600" />
              </div>
              <ProgressBar percentage={100} color="green" />
            </div>
            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Lunch</h3>
              <div className="flex items-center justify-between mt-2">
                <span className="text-lg font-bold text-yellow-600 dark:text-yellow-400">70%</span>
                <span className="text-sm text-gray-500">Partial</span>
              </div>
              <ProgressBar percentage={70} color="yellow" />
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Dinner</h3>
              <div className="flex items-center justify-between mt-2">
                <span className="text-lg font-bold text-gray-600 dark:text-gray-400">0%</span>
                <span className="text-sm text-gray-500">Pending</span>
              </div>
              <ProgressBar percentage={0} color="gray" />
            </div>
          </div>
        </div>
      )}

      {/* Upcoming Schedule */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Upcoming Schedule
        </h2>
        <div className="space-y-4">
          {dashboardData?.upcoming.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-full ${
                  item.type === 'workout' ? 'bg-blue-100 dark:bg-blue-900' :
                  item.type === 'trainer' ? 'bg-purple-100 dark:bg-purple-900' :
                  'bg-green-100 dark:bg-green-900'
                }`}>
                  {item.type === 'workout' ? <ChartBarIcon className="h-5 w-5 text-blue-600" /> :
                   item.type === 'trainer' ? <UserIcon className="h-5 w-5 text-purple-600" /> :
                   <CreditCardIcon className="h-5 w-5 text-green-600" />}
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{item.title}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.time}</p>
                </div>
              </div>
              <ClockIcon className="h-5 w-5 text-gray-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MemberDashboard;