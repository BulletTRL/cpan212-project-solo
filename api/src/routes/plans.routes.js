import { Router } from 'express';
import { createPlan, deletePlan, getPlan, listPlans, updatePlan } from '../controllers/plans.controller.js';

export const plansRouter = Router();

plansRouter.get('/', listPlans);
plansRouter.post('/', createPlan);
plansRouter.get('/:id', getPlan);
plansRouter.patch('/:id', updatePlan);
plansRouter.delete('/:id', deletePlan);
