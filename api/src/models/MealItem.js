import mongoose from 'mongoose';
import { toJSONOptions } from './to-json.js';

export const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack'];

const mealItemSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    plan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MealPlan',
      required: [true, 'planId is required'],
      cast: 'planId must be a meal plan id',
    },
    mealType: {
      type: String,
      required: [true, 'Meal type is required'],
      enum: { values: MEAL_TYPES, message: `Meal type must be one of: ${MEAL_TYPES.join(', ')}` },
    },
    foodCode: {
      type: Number,
      required: [true, 'foodCode is required'],
      cast: 'foodCode must be a CNF food code, for example 603',
      min: [1, 'foodCode must be a CNF food code, for example 603'],
      validate: { validator: Number.isInteger, message: 'foodCode must be a CNF food code, for example 603' },
    },
    foodName: {
      type: String,
      required: true,
      trim: true,
    },
    grams: {
      type: Number,
      required: [true, 'Grams is required'],
      cast: 'Grams must be a number from 1 to 2000',
      min: [1, 'Grams must be a number from 1 to 2000'],
      max: [2000, 'Grams must be a number from 1 to 2000'],
    },
    calories: { type: Number, required: true, min: 0 },
    protein: { type: Number, required: true, min: 0 },
    carbs: { type: Number, required: true, min: 0 },
    fat: { type: Number, required: true, min: 0 },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    toJSON: toJSONOptions,
  },
);

mealItemSchema.index({ plan: 1, createdAt: 1 });

export const MealItem = mongoose.model('MealItem', mealItemSchema);
