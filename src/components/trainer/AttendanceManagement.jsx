import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { 
  CalendarIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  UserGroupIcon,
  QrCodeIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import { Bar } from 'react-chartjs-2';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement,
  Title, 
  Tooltip, 
  Legend
} from 'chart.js';
import toast from 'react-hot-toast';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  BarElement,
  Title, 
  Tooltip, 
  Legend
);

const AttendanceManagement = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [stats, setStats] = useState({
    totalMembers: 0,
    presentToday: 0,
    absentToday: 0,
    attendanceRate: 0
  });
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchAttendanceData();
  }, [selectedDate]);

  const fetchAttendanceData = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const data = [
        { id: 1, name: 'Ahmed Raza', date: '2024-01-20', checkIn: '08:00 AM', checkOut: '10:00 AM', status: 'Present' },
        { id: 2, name: 'Fatima Noor', date: '2024-01-20', checkIn: '08:15 AM', checkOut: '10:30 AM', status: 'Present' },
        { id: 3, name: 'Usman Malik', date: '2024-01-20', checkIn: '-', checkOut: '-', status: 'Absent' },
        { id: 4, name: 'Sara Khan', date: '2024-01-20', checkIn: '07:45 AM', checkOut: '09:45 AM', status: 'Present' },
        { id: 5, name: 'Ali Hassan', date: '2024-01-20', checkIn: '08:30 AM', checkOut: '10:15 AM', status: 'Present' },
        { id: 6, name: 'Zara Ahmed', date: '2024-01-20', checkIn: '-', checkOut: '-', status: 'Absent' },
        { id: 7, name: 'Hassan Ali', date: '2024-01-20', checkIn: '08:00 AM', checkOut: '09:50 AM', status: 'Present' },
        { id: 8, name: 'Ayesha Khan', date: '2024-01-20', checkIn: '08:20 AM', checkOut: '10:10 AM', status: 'Present' }
      ];
      
      setAttendanceRecords(data);
      setFilteredRecords(data);
      
      const present = data.filter(d => d.status === 'Present').length;
      const total = data.length;
      setStats({
        totalMembers: total,
        presentToday: present,
        absentToday: total - present,
        attendanceRate: Math.round((present / total) * 100)
      });
    } catch (error) {
      toast.error('Failed to load attendance data');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    filterRecords(term, filterStatus, filterDate);
  };

  const handleFilterStatus = (status) => {
    setFilterStatus(status);
    filterRecords(searchTerm, status, filterDate);
  };

  const handleFilterDate = (date) => {
    setFilterDate(date);
    filterRecords(searchTerm, filterStatus, date);
  };

  const filterRecords = (term, status, date) => {
    let filtered = attendanceRecords;
    
    if (term) {
      filtered = filtered.filter(record => 
        record.name.toLowerCase().includes(term)
      );
    }
    
    if (status !== 'all') {
      filtered = filtered.filter(record => record.status === status);
    }
    
    if (date) {
      filtered = filtered.filter(record => record.date === date);
    }
    
    setFilteredRecords(filtered);
  };

  const markAttendance = (id, status) => {
    const record = attendanceRecords.find(r => r.id === id);
    if (record) {
      const updatedRecord = {
        ...record,
        status: status,
        checkIn: status === 'Present' ? new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : '-'
      };
      
      setAttendanceRecords(attendanceRecords.map(r => 
        r.id === id ? updatedRecord : r
      ));
      setFilteredRecords(filteredRecords.map(r => 
        r.id === id ? updatedRecord : r
      ));
      
      toast.success(`${record.name} marked as ${status}`);
      
      // Update stats
      const present = attendanceRecords.filter(r => r.status === 'Present').length;
      const total = attendanceRecords.length;
      setStats({
        ...stats,
        presentToday: present,
        absentToday: total - present,
        attendanceRate: Math.round((present / total) * 100)
      });
    }
  };

  const markAllPresent = () => {
    const updatedRecords = attendanceRecords.map(record => ({
      ...record,
      status: 'Present',
      checkIn: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }));
    
    setAttendanceRecords(updatedRecords);
    setFilteredRecords(updatedRecords);
    
    const present = updatedRecords.filter(r => r.status === 'Present').length;
    const total = updatedRecords.length;
    setStats({
      ...stats,
      presentToday: present,
      absentToday: 0,
      attendanceRate: 100
    });
    
    toast.success('All members marked as present');
  };

  const handleQRScan = () => {
    setShowQRScanner(true);
    // Simulate QR scan
    setTimeout(() => {
      toast.success('Attendance marked via QR code!');
      setShowQRScanner(false);
      fetchAttendanceData();
    }, 2000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Chart data for weekly attendance
  const weeklyData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Present',
        data: [35, 42, 38, 45, 40, 30, 25],
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderRadius: 4
      },
      {
        label: 'Absent',
        data: [10, 8, 12, 5, 10, 20, 25],
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
        borderRadius: 4
      }
    ]
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Attendance Management
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {selectedDate} • {stats.totalMembers} members
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleQRScan}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <QrCodeIcon className="h-5 w-5" />
            QR Scan
          </button>
          <button
            onClick={markAllPresent}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
          >
            <CheckCircleIcon className="h-5 w-5" />
            Mark All Present
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Members</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalMembers}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Present Today</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.presentToday}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Absent Today</p>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.absentToday}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Attendance Rate</p>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.attendanceRate}%</p>
        </div>
      </div>

      {/* Weekly Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Weekly Attendance Overview
        </h3>
        <Bar 
          data={weeklyData}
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
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 mb-6">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearch}
                placeholder="Search members..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              />
              <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>
          <div>
            <select
              value={filterStatus}
              onChange={(e) => handleFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="all">All Status</option>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
            </select>
          </div>
          <div>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => handleFilterDate(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
          <button
            onClick={() => {
              setSearchTerm('');
              setFilterStatus('all');
              setFilterDate('');
              setFilteredRecords(attendanceRecords);
            }}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors flex items-center gap-2"
          >
            <ArrowPathIcon className="h-4 w-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Member</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Check In</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Check Out</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <UserGroupIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {record.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {record.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center gap-1">
                      <ClockIcon className="h-4 w-4 text-gray-400" />
                      {record.checkIn}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center gap-1">
                      <ClockIcon className="h-4 w-4 text-gray-400" />
                      {record.checkOut}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      record.status === 'Present' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }`}>
                      {record.status === 'Present' ? (
                        <CheckCircleIcon className="h-3 w-3 mr-1" />
                      ) : (
                        <XCircleIcon className="h-3 w-3 mr-1" />
                      )}
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {record.status === 'Absent' && (
                      <button
                        onClick={() => markAttendance(record.id, 'Present')}
                        className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300 mr-3"
                      >
                        <CheckCircleIcon className="h-4 w-4" />
                      </button>
                    )}
                    {record.status === 'Present' && (
                      <button
                        onClick={() => markAttendance(record.id, 'Absent')}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                      >
                        <XCircleIcon className="h-4 w-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredRecords.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">No attendance records found</p>
          </div>
        )}
      </div>

      {/* QR Scanner Modal */}
      {showQRScanner && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6">
            <div className="text-center">
              <div className="mb-4">
                <div className="w-32 h-32 mx-auto border-4 border-blue-600 rounded-lg flex items-center justify-center">
                  <QrCodeIcon className="h-20 w-20 text-blue-600 animate-pulse" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Scan QR Code
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                Please scan the QR code at the gym entrance
              </p>
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
                <span className="text-sm text-gray-600 dark:text-gray-300">Scanning...</span>
              </div>
              <button
                onClick={() => setShowQRScanner(false)}
                className="w-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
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

export default AttendanceManagement;