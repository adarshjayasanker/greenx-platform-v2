import { useEffect } from "react";
import { useState } from "react"
import serviceApi from "../../../api/service.api";
import mapPublicService from "../utils/mapPublicService";

const usePublicServices = () => {
    const [services, setServices] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isCancelled = false;
        const loadServices = async() => {
            try{
                const response = await serviceApi.getPublicServices();
                if(isCancelled) return;
                const mappedServices = response.data.map(mapPublicService);
                setServices(mappedServices);
                setError(null);
            }catch(error){
                if(isCancelled) return;
                setError(error);
            }finally{
                if(!isCancelled){
                    setIsLoading(false);
                }
            }
        }
        loadServices();
        return () => {
            isCancelled = true;
        };
    }, []);

    return{
        services, isLoading, error
    }
}

export default usePublicServices;