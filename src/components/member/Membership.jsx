import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { 
  CreditCardIcon, 
  CalendarIcon, 
  CheckCircleIcon,
  ClockIcon,
  ExclamationCircleIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Membership = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [membership, setMembership] = useState(null);
  const [plans, setPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPayment, setShowPayment] = useState(false);

  useEffect(() => {
    fetchMembershipData();
    fetchPlans();
  }, []);

  const fetchMembershipData = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Sample data
      setMembership({
        plan: 'Premium',
        status: 'Active',
        startDate: '2024-01-15',
        endDate: '2024-12-31',
        remainingDays: 30,
        price: 79,
        features: [
          'Unlimited Gym Access',
          'Personal Trainer Sessions (4/month)',
          'Diet Plan Included',
          'Workout Plan Included',
          'Progress Tracking',
          'Priority Support'
        ]
      });
    } catch (error) {
      toast.error('Failed to load membership data');
    } finally {
      setLoading(false);
    }
  };

  const fetchPlans = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setPlans([
        {
          id: 1,
          name: 'Basic',
          price: 29,
          duration: '1 Month',
          features: [
            'Gym Access',
            'Basic Equipment',
            'Standard Support'
          ]
        },
        {
          id: 2,
          name: 'Premium',
          price: 79,
          duration: '1 Month',
          features: [
            'Unlimited Gym Access',
            'Personal Trainer Sessions (4/month)',
            'Diet Plan Included',
            'Workout Plan Included',
            'Progress Tracking',
            'Priority Support'
          ],
          popular: true
        },
        {
          id: 3,
          name: 'VIP',
          price: 149,
          duration: '1 Month',
          features: [
            'Everything in Premium',
            'Unlimited Trainer Sessions',
            'Custom Diet Plan',
            'Custom Workout Plan',
            '24/7 Support',
            'Free Guest Passes'
          ]
        }
      ]);
    } catch (error) {
      console.error('Error fetching plans:', error);
    }
  };

  const handleRenew = () => {
    setShowPayment(true);
  };

  const handlePayment = async () => {
    try {
      toast.loading('Processing payment...');
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.dismiss();
      toast.success('Membership renewed successfully!');
      setShowPayment(false);
      fetchMembershipData();
    } catch (error) {
      toast.error('Payment failed. Please try again.');
    }
  };

  const handleUpgrade = (plan) => {
    setSelectedPlan(plan);
    setShowPayment(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        My Membership
      </h1>

      {/* Current Membership Card */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h2 className="text-2xl font-bold">{membership?.plan} Plan</h2>
            <p className="text-blue-100 mt-1">Active since {membership?.startDate}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="bg-green-400/20 px-3 py-1 rounded-full text-sm">
                {membership?.status}
              </span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                <ClockIcon className="h-4 w-4" />
                {membership?.remainingDays} days remaining
              </span>
            </div>
          </div>
          <div className="mt-4 md:mt-0 flex flex-col items-end">
            <p className="text-3xl font-bold">${membership?.price}</p>
            <p className="text-blue-100 text-sm">per month</p>
            <button
              onClick={handleRenew}
              className="mt-2 bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2"
            >
              <ArrowPathIcon className="h-4 w-4" />
              Renew Membership
            </button>
          </div>
        </div>
      </div>

      {/* Membership Features */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Plan Features
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {membership?.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <CheckCircleIcon className="h-5 w-5 text-green-500 flex-shrink-0" />
              {feature}
            </div>
          ))}
        </div>
      </div>

      {/* Available Plans */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Available Plans
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden ${
                plan.popular ? 'ring-2 ring-blue-600' : ''
              }`}
            >
              {plan.popular && (
                <div className="bg-blue-600 text-white text-center py-2 text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <div className="p-6">
                <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                  {plan.name}
                </h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  {plan.duration}
                </p>
                <p className="mt-4">
                  <span className="text-3xl font-bold text-gray-900 dark:text-white">
                    ${plan.price}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">/month</span>
                </p>
                <ul className="mt-4 space-y-2">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <CheckCircleIcon className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handleUpgrade(plan)}
                  disabled={membership?.plan === plan.name}
                  className={`mt-6 w-full py-2 px-4 rounded-lg font-semibold transition-colors ${
                    membership?.plan === plan.name
                      ? 'bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {membership?.plan === plan.name ? 'Current Plan' : 'Upgrade'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              {selectedPlan ? `Upgrade to ${selectedPlan.name}` : 'Renew Membership'}
            </h3>
            
            <div className="space-y-4">
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${selectedPlan ? selectedPlan.price : membership?.price}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Payment Method
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white">
                  <option value="card">Credit Card</option>
                  <option value="jazzcash">JazzCash</option>
                  <option value="easypaisa">EasyPaisa</option>
                  <option value="cash">Cash</option>
                </select>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handlePayment}
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Confirm Payment
                </button>
                <button
                  onClick={() => {
                    setShowPayment(false);
                    setSelectedPlan(null);
                  }}
                  className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Membership;