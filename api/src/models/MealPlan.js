import mongoose from 'mongoose';
import { toJSONOptions } from './to-json.js';

const mealPlanSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [1, 'Name must be 1 to 60 characters'],
      maxlength: [60, 'Name must be 1 to 60 characters'],
    },
    date: {
      type: String,
      required: [true, 'Date is required'],
      match: [/^\d{4}-\d{2}-\d{2}$/, 'Date must look like 2026-12-01'],
      validate: {
        validator: (value) => !Number.isNaN(Date.parse(value)),
        message: 'Date must be a real date, like 2026-12-01',
      },
    },
    calorieGoal: {
      type: Number,
      required: [true, 'Calorie goal is required'],
      cast: 'Calorie goal must be a whole number from 800 to 6000',
      min: [800, 'Calorie goal must be a whole number from 800 to 6000'],
      max: [6000, 'Calorie goal must be a whole number from 800 to 6000'],
      validate: { validator: Number.isInteger, message: 'Calorie goal must be a whole number from 800 to 6000' },
    },
    proteinGoal: {
      type: Number,
      default: null,
      cast: 'Protein goal must be a number from 0 to 400',
      min: [0, 'Protein goal must be a number from 0 to 400'],
      max: [400, 'Protein goal must be a number from 0 to 400'],
    },
    notes: {
      type: String,
      trim: true,
      default: '',
      maxlength: [300, 'Notes must be 300 characters or fewer'],
    },
  },
  {
    timestamps: true,
    toJSON: toJSONOptions,
  },
);

mealPlanSchema.index({ date: 1, _id: 1 });
mealPlanSchema.index({ name: 1, _id: 1 });
mealPlanSchema.index({ calorieGoal: 1, _id: 1 });

export const MealPlan = mongoose.model('MealPlan', mealPlanSchema);
