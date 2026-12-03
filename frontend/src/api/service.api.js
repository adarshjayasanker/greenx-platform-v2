import apiClient from "./client";

const getPublicServices = async() => {
    return apiClient('/service');
}

const getPublicServiceBySlug = async(slug) => {
    return apiClient(`/service/${encodeURIComponent(slug)}`);
}

const getAdminServices = async() => {
    return apiClient('/service/admin');
}

const createService = async(serviceData) => {
    return apiClient('/service/admin', {
        method: "POST",
        body: JSON.stringify(serviceData)
    })
}

const updateService = async(id, serviceData) => {
    return apiClient(`/service/admin/${id}`, {
        method: "PATCH",
        body: JSON.stringify(serviceData)
    })
};

const updateServiceStatus = async (id, isActive) => {
    return apiClient(`/service/admin/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ isActive }),
    });
};

const reorderServices = async (items) => {
    return apiClient("/service/admin/reorder", {
        method: "PATCH",
        body: JSON.stringify({ items }),
    });
};


const serviceApi = {getPublicServices, getPublicServiceBySlug, getAdminServices, createService, updateService, updateServiceStatus, reorderServices};

export default serviceApi;