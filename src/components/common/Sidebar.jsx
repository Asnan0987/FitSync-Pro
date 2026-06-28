import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  HomeIcon,
  UsersIcon,
  UserGroupIcon,
  ClipboardDocumentListIcon,
  ChartBarIcon,
  CreditCardIcon,
  Cog6ToothIcon,
  CalendarIcon,
  FireIcon,
  ArrowRightOnRectangleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const Sidebar = ({ isOpen, setIsOpen, isMobile, user, logout }) => {
  const location = useLocation();

  const getMenuItems = () => {
    const role = user?.role || 'member';
    const items = [];

    switch (role) {
      case 'admin':
        items.push(
          { path: '/admin/dashboard', icon: HomeIcon, label: 'Dashboard' },
          { path: '/admin/members', icon: UsersIcon, label: 'Members' },
          { path: '/admin/trainers', icon: UserGroupIcon, label: 'Trainers' },
          { path: '/admin/plans', icon: ClipboardDocumentListIcon, label: 'Plans' },
          { path: '/admin/revenue', icon: ChartBarIcon, label: 'Revenue' },
          { path: '/admin/equipment', icon: Cog6ToothIcon, label: 'Equipment' },
          { path: '/admin/settings', icon: Cog6ToothIcon, label: 'Settings' },
        );
        break;
      case 'trainer':
        items.push(
          { path: '/trainer/dashboard', icon: HomeIcon, label: 'Dashboard' },
          { path: '/trainer/members', icon: UsersIcon, label: 'My Members' },
          { path: '/trainer/create-workout', icon: FireIcon, label: 'Create Workout' },
          { path: '/trainer/create-diet', icon: ClipboardDocumentListIcon, label: 'Create Diet' },
          { path: '/trainer/attendance', icon: CalendarIcon, label: 'Attendance' },
          { path: '/trainer/chat', icon: UserGroupIcon, label: 'Chat' },
        );
        break;
      default: // member
        items.push(
          { path: '/member/dashboard', icon: HomeIcon, label: 'Dashboard' },
          { path: '/member/profile', icon: UserGroupIcon, label: 'Profile' },
          { path: '/member/membership', icon: CreditCardIcon, label: 'Membership' },
          { path: '/member/workouts', icon: FireIcon, label: 'Workouts' },
          { path: '/member/diet', icon: ClipboardDocumentListIcon, label: 'Diet Plan' },
          { path: '/member/diet-tracker', icon: ChartBarIcon, label: 'Diet Tracker' },
          { path: '/member/progress', icon: ChartBarIcon, label: 'Progress' },
          { path: '/member/attendance', icon: CalendarIcon, label: 'Attendance' },
          { path: '/member/payments', icon: CreditCardIcon, label: 'Payments' },
          { path: '/member/book-trainer', icon: UserGroupIcon, label: 'Book Trainer' },
        );
        break;
    }

    return items;
  };

  const menuItems = getMenuItems();

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-full bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-50 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } ${isMobile ? 'w-64' : 'w-64'} flex flex-col`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <Link to="/" className="text-xl font-bold text-blue-600 dark:text-blue-400">
            FitSync Pro
          </Link>
          {isMobile && (
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          )}
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {user?.name || 'User'}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
            {user?.role || 'Member'}
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors duration-200 ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar; // ⚠️ MAKE SURE THIS LINE EXISTS