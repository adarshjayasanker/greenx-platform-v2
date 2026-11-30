import Service from '../models/service.model.js';

// PUBLIC: Retrieve all active services
export const getActiveServices = async () => {
    return await Service.find({ isActive: true })
        .sort({ displayOrder: 1, createdAt: 1, _id: 1 })
        .lean();
};


// PUBLIC: Retrieve an active service by slug
export const getActiveServiceBySlug = async (slug) => {
    return await Service.findOne({
        slug,
        isActive: true,
    }).lean();
};


// ADMIN: Retrieve all services
export const getAllServices = async () => {
    return await Service.find()
        .sort({ displayOrder: 1, createdAt: 1, _id: 1 })
        .lean();
};


// ADMIN: Create a service
export const createService = async (data) => {
    const service = new Service(data);

    return await service.save();
};


// ADMIN: Update service information
export const updateService = async (id, data) => {
    return await Service.findByIdAndUpdate(
        id,
        { $set: data },
        {
            new: true,
            runValidators: true,
        }
    ).lean();
};


// ADMIN: Activate or deactivate a service
export const updateServiceStatus = async (id, isActive) => {
    return await Service.findByIdAndUpdate(
        id,
        { $set: { isActive } },
        {
            new: true,
            runValidators: true,
        }
    ).lean();
};


// ADMIN: Reorder services
export const reorderServices = async (items) => {

    const serviceIds = items.map((item) => item.id);

    // Verify that every requested service exists.
    const existingServices = await Service.find({
        _id: { $in: serviceIds },
    })
        .select('_id')
        .lean();

    if (existingServices.length !== serviceIds.length) {
        return null;
    }

    const operations = items.map((item) => ({
        updateOne: {
            filter: { _id: item.id },
            update: {
                $set: {
                    displayOrder: item.displayOrder,
                },
            },
        },
    }));

    await Service.bulkWrite(operations);

    return await getAllServices();
};