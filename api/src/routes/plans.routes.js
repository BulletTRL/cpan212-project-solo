import { Router } from 'express';
import { createPlan, deletePlan, getPlan, listPlans, updatePlan } from '../controllers/plans.controller.js';
import { validate } from '../middleware/validate.js';
import { validatePlanInput } from '../validators/plan.js';

export const plansRouter = Router();

plansRouter.get('/', listPlans);
plansRouter.post('/', validate(validatePlanInput), createPlan);
plansRouter.get('/:id', getPlan);
plansRouter.patch('/:id', validate(validatePlanInput, { partial: true }), updatePlan);
plansRouter.delete('/:id', deletePlan);
