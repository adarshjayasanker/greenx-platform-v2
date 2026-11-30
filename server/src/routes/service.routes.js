import express from 'express';
import asyncHandler from '../utils/asyncHandler.js';
import { createServiceHandler, getAdminServices, getServiceBySlug, getServices, reorderServicesHandler, updateServiceHandler, updateServiceStatusHandler } from '../controllers/service.controller.js';
import requireAuth from '../middleware/auth.middleware.js';

const serviceRouter = express.Router();

serviceRouter.get('/admin', requireAuth, asyncHandler(getAdminServices));
serviceRouter.post('/admin', requireAuth, asyncHandler(createServiceHandler));
serviceRouter.patch('/admin/reorder', requireAuth, asyncHandler(reorderServicesHandler));
serviceRouter.patch('/admin/:id/status', requireAuth, asyncHandler(updateServiceStatusHandler));
serviceRouter.patch('/admin/:id', requireAuth, asyncHandler(updateServiceHandler));
serviceRouter.get('/', asyncHandler(getServices));
serviceRouter.get('/:slug', asyncHandler(getServiceBySlug));

export default serviceRouter;