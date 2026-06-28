import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { 
  UsersIcon, 
  CalendarIcon, 
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  UserGroupIcon,
  CheckCircleIcon,
  ClockIcon,
  ArrowUpIcon
} from '@heroicons/react/24/outline';
import StatCard from '../shared/StatCard';
import ChartCard from '../shared/ChartCard';
import { Line, Bar } from 'react-chartjs-2';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title, 
  Tooltip, 
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title, 
  Tooltip, 
  Legend
);

const TrainerDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    stats: {
      totalMembers: 25,
      todaySessions: 5,
      upcomingBookings: 3,
      pendingRequests: 2,
      completionRate: 85
    },
    memberProgress: {
      labels: ['Ali', 'Sara', 'Usman', 'Fatima', 'Ahmed'],
      progress: [75, 90, 60, 85, 70]
    },
    weeklyPerformance: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      sessions: [4, 5, 3, 6, 5, 2, 1]
    },
    recentMembers: [
      { name: 'Ali Khan', progress: 75, lastSession: '2 hours ago' },
      { name: 'Sara Ahmed', progress: 90, lastSession: '4 hours ago' },
      { name: 'Usman Malik', progress: 60, lastSession: '1 day ago' },
      { name: 'Fatima Noor', progress: 85, lastSession: '1 day ago' }
    ],
    upcomingSessions: [
      { member: 'Ahmed Raza', time: 'Today 2:00 PM', type: 'Workout' },
      { member: 'Zara Khan', time: 'Today 4:00 PM', type: 'Diet Consultation' },
      { member: 'Hassan Ali', time: 'Tomorrow 10:00 AM', type: 'Workout' }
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
  const progressChartData = {
    labels: dashboardData.memberProgress.labels,
    datasets: [
      {
        label: 'Member Progress (%)',
        data: dashboardData.memberProgress.progress,
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderRadius: 8
      }
    ]
  };

  const performanceChartData = {
    labels: dashboardData.weeklyPerformance.labels,
    datasets: [
      {
        label: 'Sessions',
        data: dashboardData.weeklyPerformance.sessions,
        borderColor: 'rgb(139, 92, 246)',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold">Welcome back, {user?.name}!</h1>
        <p className="text-purple-100 mt-1">Here's your training overview</p>
        <div className="flex flex-wrap gap-4 mt-4">
          <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
            <CheckCircleIcon className="h-5 w-5" />
            <span>Completion Rate: {dashboardData.stats.completionRate}%</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
            <ClockIcon className="h-5 w-5" />
            <span>Today: {dashboardData.stats.todaySessions} sessions</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Members"
          value={dashboardData.stats.totalMembers}
          icon={UsersIcon}
          trend="up"
          percentage={12}
          color="blue"
        />
        <StatCard
          title="Today's Sessions"
          value={dashboardData.stats.todaySessions}
          icon={CalendarIcon}
          trend="up"
          percentage={8}
          color="green"
        />
        <StatCard
          title="Upcoming Bookings"
          value={dashboardData.stats.upcomingBookings}
          icon={UserGroupIcon}
          trend="up"
          percentage={5}
          color="purple"
        />
        <StatCard
          title="Pending Requests"
          value={dashboardData.stats.pendingRequests}
          icon={ChatBubbleLeftRightIcon}
          trend="down"
          percentage={2}
          color="orange"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Member Progress">
          <Bar 
            data={progressChartData}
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
        </ChartCard>

        <ChartCard title="Weekly Performance">
          <Line 
            data={performanceChartData}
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

      {/* Recent Members and Upcoming Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Members */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Members
          </h3>
          <div className="space-y-3">
            {dashboardData.recentMembers.map((member, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{member.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{member.lastSession}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div 
                      className="bg-blue-600 rounded-full h-2" 
                      style={{ width: `${member.progress}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                    {member.progress}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Sessions */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Upcoming Sessions
          </h3>
          <div className="space-y-3">
            {dashboardData.upcomingSessions.map((session, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{session.member}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{session.time}</p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full ${
                  session.type === 'Workout' 
                    ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300'
                    : 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300'
                }`}>
                  {session.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
            <UsersIcon className="h-6 w-6 text-blue-600 mx-auto" />
            <p className="text-sm font-medium text-blue-600 mt-2">View Members</p>
          </button>
          <button className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
            <CalendarIcon className="h-6 w-6 text-green-600 mx-auto" />
            <p className="text-sm font-medium text-green-600 mt-2">Schedule Session</p>
          </button>
          <button className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
            <ChartBarIcon className="h-6 w-6 text-purple-600 mx-auto" />
            <p className="text-sm font-medium text-purple-600 mt-2">Track Progress</p>
          </button>
          <button className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors">
            <ChatBubbleLeftRightIcon className="h-6 w-6 text-orange-600 mx-auto" />
            <p className="text-sm font-medium text-orange-600 mt-2">Send Message</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrainerDashboard;