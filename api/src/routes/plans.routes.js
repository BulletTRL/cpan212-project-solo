import { Router } from 'express';
import { createPlan, deletePlan, getPlan, listPlans, updatePlan } from '../controllers/plans.controller.js';
import { requireAuth } from '../middleware/require-auth.js';

export const plansRouter = Router();

plansRouter.get('/', listPlans);
plansRouter.post('/', requireAuth, createPlan);
plansRouter.get('/:id', getPlan);
plansRouter.patch('/:id', requireAuth, updatePlan);
plansRouter.delete('/:id', requireAuth, deletePlan);
