import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { 
  UsersIcon,
  UserIcon,
  ChartBarIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  EnvelopeIcon,
  PhoneIcon,
  MagnifyingGlassIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const TrainerMembers = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [members, setMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedMember, setSelectedMember] = useState(null);
  const [showMemberDetails, setShowMemberDetails] = useState(false);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const data = [
        {
          id: 1,
          name: 'Ahmed Raza',
          email: 'ahmed@example.com',
          phone: '+1 234 567 8900',
          joinDate: '2024-01-15',
          status: 'Active',
          progress: 75,
          lastSession: '2024-01-18',
          goals: 'Weight Loss',
          attendance: 85,
          workoutsCompleted: 12
        },
        {
          id: 2,
          name: 'Fatima Noor',
          email: 'fatima@example.com',
          phone: '+1 234 567 8901',
          joinDate: '2024-01-10',
          status: 'Active',
          progress: 90,
          lastSession: '2024-01-19',
          goals: 'Muscle Gain',
          attendance: 92,
          workoutsCompleted: 15
        },
        {
          id: 3,
          name: 'Usman Malik',
          email: 'usman@example.com',
          phone: '+1 234 567 8902',
          joinDate: '2024-01-20',
          status: 'Active',
          progress: 60,
          lastSession: '2024-01-17',
          goals: 'Body Building',
          attendance: 78,
          workoutsCompleted: 8
        },
        {
          id: 4,
          name: 'Sara Khan',
          email: 'sara@example.com',
          phone: '+1 234 567 8903',
          joinDate: '2024-01-05',
          status: 'Active',
          progress: 85,
          lastSession: '2024-01-19',
          goals: 'Fitness',
          attendance: 90,
          workoutsCompleted: 14
        },
        {
          id: 5,
          name: 'Ali Hassan',
          email: 'ali@example.com',
          phone: '+1 234 567 8904',
          joinDate: '2024-01-25',
          status: 'Inactive',
          progress: 40,
          lastSession: '2024-01-10',
          goals: 'Weight Loss',
          attendance: 45,
          workoutsCompleted: 5
        }
      ];
      
      setMembers(data);
      setFilteredMembers(data);
    } catch (error) {
      toast.error('Failed to load members');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    filterMembers(term, filterStatus);
  };

  const handleFilter = (status) => {
    setFilterStatus(status);
    filterMembers(searchTerm, status);
  };

  const filterMembers = (term, status) => {
    let filtered = members;
    
    if (term) {
      filtered = filtered.filter(member => 
        member.name.toLowerCase().includes(term) ||
        member.email.toLowerCase().includes(term)
      );
    }
    
    if (status !== 'all') {
      filtered = filtered.filter(member => member.status === status);
    }
    
    setFilteredMembers(filtered);
  };

  const viewMemberDetails = (member) => {
    setSelectedMember(member);
    setShowMemberDetails(true);
  };

  const getStatusColor = (status) => {
    return status === 'Active' 
      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 60) return 'bg-blue-500';
    if (progress >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            My Members
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {filteredMembers.length} members assigned to you
          </p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearch}
              placeholder="Search members..."
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white w-48 md:w-64"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => handleFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="all">All</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMembers.map((member) => (
          <div
            key={member.id}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => viewMemberDetails(member)}
          >
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                    <UserIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {member.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <span className={getStatusColor(member.status)}>
                        {member.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {member.progress}%
                  </span>
                  <div className="w-20 h-2 bg-gray-200 dark:bg-gray-600 rounded-full mt-1">
                    <div 
                      className={`h-2 rounded-full ${getProgressColor(member.progress)}`}
                      style={{ width: `${member.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                <div className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
                  <CalendarIcon className="h-4 w-4 text-gray-400" />
                  Joined {member.joinDate}
                </div>
                <div className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
                  <ChartBarIcon className="h-4 w-4 text-gray-400" />
                  {member.workoutsCompleted} workouts
                </div>
                <div className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
                  <ClockIcon className="h-4 w-4 text-gray-400" />
                  {member.attendance}% attendance
                </div>
                <div className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
                  <CheckCircleIcon className="h-4 w-4 text-gray-400" />
                  Goal: {member.goals}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-between">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toast.success(`Message sent to ${member.name}`);
                  }}
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium flex items-center gap-1"
                >
                  <EnvelopeIcon className="h-4 w-4" />
                  Message
                </button>
                <Link
                  to={`/trainer/member-progress/${member.id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300 text-sm font-medium"
                >
                  View Progress →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMembers.length === 0 && (
        <div className="text-center py-12">
          <UsersIcon className="h-16 w-16 text-gray-400 mx-auto" />
          <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
            No Members Found
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            {searchTerm ? 'Try adjusting your search' : 'No members assigned to you yet'}
          </p>
        </div>
      )}

      {/* Member Details Modal */}
      {showMemberDetails && selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                    <UserIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      {selectedMember.name}
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {selectedMember.goals} • {selectedMember.status}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowMemberDetails(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Contact Info */}
              <div>
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                  Contact Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                    {selectedMember.email}
                  </div>
                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <PhoneIcon className="h-5 w-5 text-gray-400" />
                    {selectedMember.phone}
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div>
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                  Statistics
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg text-center">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedMember.progress}%
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Progress</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg text-center">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedMember.attendance}%
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Attendance</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg text-center">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedMember.workoutsCompleted}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Workouts</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg text-center">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedMember.lastSession}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Last Session</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div>
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to={`/trainer/member-progress/${selectedMember.id}`}
                    className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 p-3 rounded-lg text-center hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                  >
                    <ChartBarIcon className="h-5 w-5 mx-auto" />
                    <span className="text-sm font-medium">View Progress</span>
                  </Link>
                  <button
                    onClick={() => {
                      toast.success(`Message sent to ${selectedMember.name}`);
                      setShowMemberDetails(false);
                    }}
                    className="bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 p-3 rounded-lg text-center hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
                  >
                    <EnvelopeIcon className="h-5 w-5 mx-auto" />
                    <span className="text-sm font-medium">Send Message</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrainerMembers;