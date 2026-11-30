import { getActiveServices, getActiveServiceBySlug, getAllServices, createService, updateService, updateServiceStatus, reorderServices } from "../services/service.service.js";
import { validateCreateService, validateUpdateService, validateServiceStatus, validateReorderServices } from "../validators/service.validator.js";
import mapService from "../utils/service.mapper.js";

export const getServices = async(req, res) => {
    const services = await getActiveServices();
    return res.status(200).json({
        success: true,
        message: "Services retrieved successfully.",
        data: services.map(mapService),
    });
};

export const getServiceBySlug = async (req, res) => {
    const service = await getActiveServiceBySlug(req.params.slug);

    if (!service) {
        return res.status(404).json({
            success: false,
            message: 'Service not found.',
        });
    }

    return res.status(200).json({
        success: true,
        message: 'Service retrieved successfully.',
        data: mapService(service),
    });
};

export const getAdminServices = async (req, res) => {
    const services = await getAllServices();

    return res.status(200).json({
        success: true,
        message: 'Services retrieved successfully.',
        data: services.map(mapService),
    });
};

export const createServiceHandler = async (req, res) => {
    const errors = validateCreateService(req.body);

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid service data.',
            errors,
        });
    }

    const service = await createService(req.body);

    return res.status(201).json({
        success: true,
        message: 'Service created successfully.',
        data: mapService(service),
    });
};


// ADMIN: PATCH /service/admin/:id
export const updateServiceHandler = async (req, res) => {
    const errors = validateUpdateService(req.body);

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid service data.',
            errors,
        });
    }

    const service = await updateService(req.params.id, req.body);

    if (!service) {
        return res.status(404).json({
            success: false,
            message: 'Service not found.',
        });
    }

    return res.status(200).json({
        success: true,
        message: 'Service updated successfully.',
        data: mapService(service),
    });
};


// ADMIN: PATCH /service/admin/:id/status
export const updateServiceStatusHandler = async (req, res) => {
    const errors = validateServiceStatus(req.body);

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid service status.',
            errors,
        });
    }

    const service = await updateServiceStatus(
        req.params.id,
        req.body.isActive
    );

    if (!service) {
        return res.status(404).json({
            success: false,
            message: 'Service not found.',
        });
    }

    return res.status(200).json({
        success: true,
        message: 'Service status updated successfully.',
        data: mapService(service),
    });
};


// ADMIN: PATCH /service/admin/reorder
export const reorderServicesHandler = async (req, res) => {
    const errors = validateReorderServices(req.body);

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid service ordering data.',
            errors,
        });
    }

    const services = await reorderServices(req.body.items);

    if (!services) {
        return res.status(404).json({
            success: false,
            message: 'One or more services were not found.',
        });
    }

    return res.status(200).json({
        success: true,
        message: 'Services reordered successfully.',
        data: services.map(mapService),
    });
};