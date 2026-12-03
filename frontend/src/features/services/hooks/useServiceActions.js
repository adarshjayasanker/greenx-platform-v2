import { useState } from "react"
import serviceApi from "../../../api/service.api";

const useServiceActions = () => {
    const [isCreating, setIsCreating] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
    const [isReordering, setIsReordering] = useState(false);

    const [error, setError] = useState(null);

    const createService = async(serviceData) => {
        setIsCreating(true);
        setError(null);
        try{
            const response = await serviceApi.createService(serviceData);
            return response.data;
        }catch(error){
            setError(error);
            throw error;
        }finally{
            setIsCreating(false);
        }
    };

    const updateService = async(id, serviceData) => {
        setIsUpdating(true);
        setError(null);
        try{
            const response = await serviceApi.updateService(id, serviceData);
            return response.data;
        }catch(error){
            setError(error);
            throw error;
        }finally{
            setIsUpdating(false);
        }
    };

    const updateServiceStatus = async(id, isActive) => {
        setIsUpdatingStatus(true);
        setError(null);
        try{
            const response = await serviceApi.updateServiceStatus(id, isActive);
            return response.data;
        }catch(error){
            setError(error);
            throw error;
        }finally{
            setIsUpdatingStatus(false);
        }
    }

    const reorderServices = async(items) => {
        setIsReordering(true);
        setError(null);
        try{
            const response = await serviceApi.reorderServices(items);
            return response.data;
        }catch(error){
            setError(error);
            throw error;
        }finally{
            setIsReordering(false);
        }
    };

    const clearError = () => {
        setError(null);
    };

    return {createService, updateService, updateServiceStatus, reorderServices, isCreating, isUpdating, isUpdatingStatus, isReordering, error, clearError};
}

export default useServiceActions;