import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { 
  UsersIcon, 
  UserGroupIcon, 
  CreditCardIcon, 
  ChartBarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  CalendarIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline';
import StatCard from '../shared/StatCard';
import ChartCard from '../shared/ChartCard';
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

const AdminDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    stats: {
      totalRevenue: 12500,
      totalMembers: 150,
      activeMemberships: 120,
      totalTrainers: 8,
      todayAttendance: 45
    },
    revenueData: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      values: [2000, 2500, 3000, 2800, 3500, 4000]
    },
    membershipData: {
      labels: ['Basic', 'Premium', 'VIP'],
      values: [60, 40, 20]
    },
    attendanceData: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      present: [35, 42, 38, 45, 40, 30, 25],
      absent: [10, 8, 12, 5, 10, 20, 25]
    },
    recentActivities: [
      { type: 'member', message: 'John Doe joined as Premium member', time: '2 hours ago' },
      { type: 'payment', message: 'Payment received from Sarah Khan', time: '3 hours ago' },
      { type: 'trainer', message: 'Ali Ahmed joined as trainer', time: '5 hours ago' },
      { type: 'member', message: 'Usman Ali upgraded to VIP plan', time: '1 day ago' }
    ]
  });

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Chart configurations
  const revenueChartData = {
    labels: dashboardData.revenueData.labels,
    datasets: [
      {
        label: 'Revenue ($)',
        data: dashboardData.revenueData.values,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const membershipChartData = {
    labels: dashboardData.membershipData.labels,
    datasets: [
      {
        data: dashboardData.membershipData.values,
        backgroundColor: ['#3B82F6', '#8B5CF6', '#10B981'],
        borderWidth: 0
      }
    ]
  };

  const attendanceChartData = {
    labels: dashboardData.attendanceData.labels,
    datasets: [
      {
        label: 'Present',
        data: dashboardData.attendanceData.present,
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderRadius: 4
      },
      {
        label: 'Absent',
        data: dashboardData.attendanceData.absent,
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
        borderRadius: 4
      }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold">Welcome back, {user?.name}!</h1>
        <p className="text-blue-100 mt-1">Here's your gym management overview</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Revenue"
          value={`$${dashboardData.stats.totalRevenue.toLocaleString()}`}
          icon={CurrencyDollarIcon}
          trend="up"
          percentage={12}
          color="green"
        />
        <StatCard
          title="Total Members"
          value={dashboardData.stats.totalMembers}
          icon={UsersIcon}
          trend="up"
          percentage={8}
          color="blue"
        />
        <StatCard
          title="Active Memberships"
          value={dashboardData.stats.activeMemberships}
          icon={CreditCardIcon}
          trend="up"
          percentage={5}
          color="purple"
        />
        <StatCard
          title="Today's Attendance"
          value={dashboardData.stats.todayAttendance}
          icon={CalendarIcon}
          trend="down"
          percentage={3}
          color="orange"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Revenue Overview">
          <Line 
            data={revenueChartData} 
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'top',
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

        <ChartCard title="Membership Distribution">
          <div className="flex justify-center">
            <div className="w-64 h-64">
              <Doughnut 
                data={membershipChartData}
                options={{
                  responsive: true,
                  plugins: {
                    legend: {
                      position: 'bottom',
                    }
                  }
                }}
              />
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCard title="Weekly Attendance">
            <Bar 
              data={attendanceChartData}
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: 'top',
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

        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Quick Stats
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm text-gray-600 dark:text-gray-300">Trainers</span>
                <span className="text-lg font-bold text-gray-900 dark:text-white">
                  {dashboardData.stats.totalTrainers}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm text-gray-600 dark:text-gray-300">New Members (This Month)</span>
                <span className="text-lg font-bold text-green-600">+12</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm text-gray-600 dark:text-gray-300">Pending Payments</span>
                <span className="text-lg font-bold text-red-600">3</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm text-gray-600 dark:text-gray-300">Expiring Memberships</span>
                <span className="text-lg font-bold text-yellow-600">5</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Recent Activities
        </h3>
        <div className="space-y-3">
          {dashboardData.recentActivities.map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-full ${
                  activity.type === 'member' ? 'bg-blue-100 dark:bg-blue-900' :
                  activity.type === 'payment' ? 'bg-green-100 dark:bg-green-900' :
                  'bg-purple-100 dark:bg-purple-900'
                }`}>
                  {activity.type === 'member' ? <UsersIcon className="h-4 w-4 text-blue-600" /> :
                   activity.type === 'payment' ? <CreditCardIcon className="h-4 w-4 text-green-600" /> :
                   <UserGroupIcon className="h-4 w-4 text-purple-600" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {activity.message}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {activity.time}
                  </p>
                </div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                activity.type === 'member' ? 'bg-blue-100 text-blue-600' :
                activity.type === 'payment' ? 'bg-green-100 text-green-600' :
                'bg-purple-100 text-purple-600'
              }`}>
                {activity.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;