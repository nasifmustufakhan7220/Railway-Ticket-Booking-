import { Router } from 'express';
import availabilityController from './availability.controller.ts';

export const availabilityRouter = Router();

availabilityRouter.get('/', availabilityController.getAllAvailabilities);
