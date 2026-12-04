import { useState } from "react";
import { Plus, RefreshCw } from "lucide-react";

import Button from "../../components/ui/button/Button";
import ServiceForm from "../../features/services/components/ServiceForm";
import ServicesTable from "../../features/services/components/ServicesTable";

import useServices from "../../features/services/hooks/useServices";
import useServiceActions from "../../features/services/hooks/useServiceActions";

const AdminServices = () => {
    // Service listing state and operations.
    const {
        services,
        isLoading,
        error: servicesError,
        refreshServices,
    } = useServices();

    // Service mutation operations.
    const {
        createService,
        updateService,
        updateServiceStatus,
        reorderServices,
        isCreating,
        isUpdating,
        isUpdatingStatus,
        isReordering,
        error: actionError,
        clearError,
    } = useServiceActions();

    // Form visibility and editing state.
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedService, setSelectedService] = useState(null);

    // Open the form for creating a service.
    const handleCreate = () => {
        clearError();
        setSelectedService(null);
        setIsFormOpen(true);
    };

    const handleMoveUp = async(index) => {
        if(index <= 0 || isReordering) return;
        const reorderedServices = [...services];
        [reorderedServices[index-1], reorderedServices[index]] = [reorderedServices[index], reorderedServices[index-1]];
        const items = reorderedServices.map((service, index) => ({
            id: service.id,
            displayOrder: index+1,
        }));
        try{
            await reorderServices(items);
            refreshServices();
        }catch{
            //The mutation hook stores the API error
        }
    };

    const handleMoveDown = async(index) => {
        if(index >= services.length - 1 || isReordering) return;
        const reorderedServices = [...services];
        [reorderedServices[index], reorderedServices[index + 1]] = [reorderedServices[index + 1], reorderedServices[index]];
        const items = reorderedServices.map((service, index) => ({
            id: service.id,
            displayOrder: index + 1,
        }));
        try{
            await reorderServices(items);
            refreshServices();
        }catch{
            //The mutation hook stores the API error.
        }
    }

    // Open the form for editing an existing service.
    const handleEdit = (service) => {
        clearError();
        setSelectedService(service);
        setIsFormOpen(true);
    };

    // Close the form.
    const handleCancel = () => {
        clearError();
        setSelectedService(null);
        setIsFormOpen(false);
    };

    // Create or update a service.
    const handleSubmit = async (serviceData) => {
        if (selectedService) {
            await updateService(selectedService.id, serviceData);
        } else {
            await createService(serviceData);
        }

        setIsFormOpen(false);
        setSelectedService(null);

        refreshServices();
    };

    // Activate or deactivate a service.
    const handleToggleStatus = async (service) => {
        const action = service.isActive ? "deactivate" : "activate";

        const confirmed = window.confirm(
            `Are you sure you want to ${action} "${service.title}"?`
        );

        if (!confirmed) return;

        clearError();

        try {
            await updateServiceStatus(
                service.id,
                !service.isActive
            );

            refreshServices();
        } catch {
            // The mutation hook stores the API error.
        }
    };

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Services
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage the services displayed on the public website.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <Button
                        onClick={refreshServices}
                        disabled={isLoading}
                        className="bg-gray-100 text-gray-700 hover:bg-gray-200"
                    >
                        <RefreshCw size={16} />
                        Refresh
                    </Button>

                    {!isFormOpen && (
                        <Button onClick={handleCreate}>
                            <Plus size={16} />
                            Add Service
                        </Button>
                    )}
                </div>
            </div>

            {/* Service Form */}
            {isFormOpen && (
                <ServiceForm
                    key={selectedService?.id ?? "new-service"}
                    service={selectedService}
                    onSubmit={handleSubmit}
                    onCancel={handleCancel}
                    isSubmitting={isCreating || isUpdating}
                    error={actionError}
                />
            )}

            {/* Service Loading State */}
            {isLoading && (
                <div className="rounded-xl border border-gray-200 bg-white px-6 py-12 text-center">
                    <p className="text-sm text-gray-500">
                        Loading services...
                    </p>
                </div>
            )}

            {/* Service Loading Error */}
            {!isLoading && servicesError && (
                <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-6 py-5"
                >
                    <p className="text-sm font-medium text-red-700">
                        Unable to load services.
                    </p>

                    <p className="mt-1 text-sm text-red-600">
                        {servicesError.message}
                    </p>

                    <Button
                        onClick={refreshServices}
                        className="mt-4"
                    >
                        Try Again
                    </Button>
                </div>
            )}

            {/* Service List */}
            {!isLoading && !servicesError && (
                <>
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900">
                                All Services
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                {services.length}{" "}
                                {services.length === 1
                                    ? "service"
                                    : "services"}{" "}
                                configured.
                            </p>
                        </div>
                    </div>

                    <ServicesTable
                        services={services}
                        onEdit={handleEdit}
                        onToggleStatus={handleToggleStatus}
                        onMoveUp={handleMoveUp}
                        onMoveDown={handleMoveDown}
                        isUpdatingStatus={isUpdatingStatus}
                        isReordering={isReordering}
                    />
                </>
            )}
        </div>
    );
};

export default AdminServices;