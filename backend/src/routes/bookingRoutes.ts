import { Router } from 'express';
import { getRecords, createRecord, deleteRecord } from '../controllers/bookingController.js';
import { Authorize } from '../middleware/authMiddleware.js';

const routes = Router();
routes.get('/', getRecords);
routes.post('/', Authorize, createRecord);
routes.delete('/:id', deleteRecord);

export const bookingRoutes = routes;
