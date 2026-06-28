import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { useAuth } from '../../hooks/useAuth';
import { dietAPI } from '../../api/diet';
import toast from 'react-hot-toast';

const CreateDietPlan = () => {
  const { user } = useAuth();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const { register, control, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      member_id: '',
      breakfast: [{ item: '', quantity: '' }],
      lunch: [{ item: '', quantity: '' }],
      dinner: [{ item: '', quantity: '' }],
      snacks: [{ item: '', quantity: '' }],
      water_goal: 3000,
      calorie_goal: 2200,
      goal: 'weight_loss'
    }
  });

  const { fields: breakfastFields, append: appendBreakfast, remove: removeBreakfast } = useFieldArray({
    control,
    name: 'breakfast'
  });

  const { fields: lunchFields, append: appendLunch, remove: removeLunch } = useFieldArray({
    control,
    name: 'lunch'
  });

  const { fields: dinnerFields, append: appendDinner, remove: removeDinner } = useFieldArray({
    control,
    name: 'dinner'
  });

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      // Replace with actual API call
      const response = await fetch('/api/trainer/members');
      const data = await response.json();
      setMembers(data);
    } catch (error) {
      console.error('Error fetching members:', error);
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Format the data
      const dietPlan = {
        member_id: data.member_id,
        breakfast: data.breakfast.map(item => `${item.quantity} ${item.item}`).join('\n'),
        lunch: data.lunch.map(item => `${item.quantity} ${item.item}`).join('\n'),
        dinner: data.dinner.map(item => `${item.quantity} ${item.item}`).join('\n'),
        snacks: data.snacks.map(item => `${item.quantity} ${item.item}`).join('\n'),
        water_goal: data.water_goal,
        calorie_goal: data.calorie_goal,
        goal: data.goal,
        trainer_id: user.id
      };

      await dietAPI.createDietPlan(dietPlan);
      toast.success('Diet plan created successfully!');
    } catch (error) {
      toast.error('Failed to create diet plan');
    } finally {
      setLoading(false);
    }
  };

  const renderMealFields = (mealType, fields, append, remove) => (
    <div className="space-y-3">
      <h4 className="text-lg font-medium text-gray-900 dark:text-white capitalize">
        {mealType}
      </h4>
      {fields.map((field, index) => (
        <div key={field.id} className="flex gap-3 items-center">
          <input
            {...register(`${mealType}.${index}.item`, { required: 'Item is required' })}
            placeholder="Food item"
            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          />
          <input
            {...register(`${mealType}.${index}.quantity`, { required: 'Quantity is required' })}
            placeholder="Quantity"
            className="w-32 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          />
          <button
            type="button"
            onClick={() => remove(index)}
            className="text-red-600 hover:text-red-800"
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => append({ item: '', quantity: '' })}
        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
      >
        + Add item
      </button>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Create Diet Plan
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Select Member */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Select Member
          </label>
          <select
            {...register('member_id', { required: 'Please select a member' })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="">Select a member</option>
            {members.map(member => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </select>
          {errors.member_id && (
            <p className="mt-1 text-sm text-red-600">{errors.member_id.message}</p>
          )}
        </div>

        {/* Meals */}
        <div className="space-y-6">
          {renderMealFields('breakfast', breakfastFields, appendBreakfast, removeBreakfast)}
          {renderMealFields('lunch', lunchFields, appendLunch, removeLunch)}
          {renderMealFields('dinner', dinnerFields, appendDinner, removeDinner)}
        </div>

        {/* Goals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Water Goal (ml)
            </label>
            <input
              {...register('water_goal')}
              type="number"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Calorie Goal (kcal)
            </label>
            <input
              {...register('calorie_goal')}
              type="number"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Diet Goal
          </label>
          <select
            {...register('goal')}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="weight_loss">Weight Loss</option>
            <option value="muscle_gain">Muscle Gain</option>
            <option value="maintenance">Maintenance</option>
            <option value="body_building">Body Building</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Creating...' : 'Create Diet Plan'}
        </button>
      </form>
    </div>
  );
};

export default CreateDietPlan;