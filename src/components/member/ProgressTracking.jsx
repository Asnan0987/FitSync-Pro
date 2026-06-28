import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { 
  ChartBarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  UserIcon,
  ScaleIcon,
  PlusCircleIcon,
  PencilIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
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
import toast from 'react-hot-toast';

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

const ProgressTracking = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [progressData, setProgressData] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [formData, setFormData] = useState({
    weight: '',
    bodyFat: '',
    chestSize: '',
    armSize: '',
    waistSize: ''
  });

  useEffect(() => {
    fetchProgressData();
  }, []);

  const fetchProgressData = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setProgressData([
        { id: 1, date: '2024-01-01', weight: 90, bodyFat: 25, chestSize: 42, armSize: 14, waistSize: 34 },
        { id: 2, date: '2024-01-08', weight: 88, bodyFat: 24, chestSize: 42.5, armSize: 14.5, waistSize: 33.5 },
        { id: 3, date: '2024-01-15', weight: 86, bodyFat: 23, chestSize: 43, armSize: 14.8, waistSize: 33 },
        { id: 4, date: '2024-01-22', weight: 84, bodyFat: 22, chestSize: 43.5, armSize: 15, waistSize: 32.5 },
        { id: 5, date: '2024-01-29', weight: 82, bodyFat: 21, chestSize: 44, armSize: 15.2, waistSize: 32 }
      ]);
    } catch (error) {
      toast.error('Failed to load progress data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddEntry = async () => {
    try {
      const newEntry = {
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
        ...formData
      };
      setProgressData([...progressData, newEntry]);
      toast.success('Progress entry added successfully!');
      setShowAddModal(false);
      resetForm();
    } catch (error) {
      toast.error('Failed to add entry');
    }
  };

  const handleEditEntry = async () => {
    try {
      setProgressData(progressData.map(entry => 
        entry.id === selectedEntry.id ? { ...entry, ...formData } : entry
      ));
      toast.success('Progress entry updated successfully!');
      setShowEditModal(false);
      resetForm();
    } catch (error) {
      toast.error('Failed to update entry');
    }
  };

  const handleDeleteEntry = async (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      try {
        setProgressData(progressData.filter(entry => entry.id !== id));
        toast.success('Entry deleted successfully!');
      } catch (error) {
        toast.error('Failed to delete entry');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      weight: '',
      bodyFat: '',
      chestSize: '',
      armSize: '',
      waistSize: ''
    });
  };

  const openEditModal = (entry) => {
    setSelectedEntry(entry);
    setFormData({
      weight: entry.weight,
      bodyFat: entry.bodyFat,
      chestSize: entry.chestSize,
      armSize: entry.armSize,
      waistSize: entry.waistSize
    });
    setShowEditModal(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Chart Data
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
      }
    ]
  };

  const bodyFatChartData = {
    labels: progressData.map(d => d.date),
    datasets: [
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

  const latest = progressData[progressData.length - 1];
  const first = progressData[0];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Progress Tracking
        </h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <PlusCircleIcon className="h-5 w-5" />
          Add Entry
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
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
          <p className="text-sm text-gray-500 dark:text-gray-400">Chest</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{latest?.chestSize || '-'}"</p>
          {first && latest && (
            <p className={`text-xs ${latest.chestSize > first.chestSize ? 'text-green-500' : 'text-red-500'}`}>
              {latest.chestSize > first.chestSize ? '↑' : '↓'} {Math.abs(latest.chestSize - first.chestSize).toFixed(1)}"
            </p>
          )}
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Arms</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{latest?.armSize || '-'}"</p>
          {first && latest && (
            <p className={`text-xs ${latest.armSize > first.armSize ? 'text-green-500' : 'text-red-500'}`}>
              {latest.armSize > first.armSize ? '↑' : '↓'} {Math.abs(latest.armSize - first.armSize).toFixed(1)}"
            </p>
          )}
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Waist</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{latest?.waistSize || '-'}"</p>
          {first && latest && (
            <p className={`text-xs ${latest.waistSize < first.waistSize ? 'text-green-500' : 'text-red-500'}`}>
              {latest.waistSize < first.waistSize ? '↓' : '↑'} {Math.abs(latest.waistSize - first.waistSize).toFixed(1)}"
            </p>
          )}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Weight Progress
          </h3>
          <Line 
            data={weightChartData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  display: false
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
            Body Fat Progress
          </h3>
          <Line 
            data={bodyFatChartData}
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
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Progress History
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Weight (kg)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Body Fat %</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Chest "</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Arms "</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Waist "</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {progressData.map((entry, index) => (
                <tr key={entry.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {entry.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {entry.weight}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {entry.bodyFat}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {entry.chestSize}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {entry.armSize}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {entry.waistSize}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => openEditModal(entry)}
                      className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mr-3"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteEntry(entry.id)}
                      className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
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
                onClick={handleAddEntry}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Entry
              </button>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  resetForm();
                }}
                className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Edit Progress Entry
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
                />
              </div>
            </div>
            <div className="flex gap-4 mt-6">
              <button
                onClick={handleEditEntry}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Update Entry
              </button>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  resetForm();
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

export default ProgressTracking;