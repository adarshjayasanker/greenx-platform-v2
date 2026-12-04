import { useEffect } from "react";
import { useState } from "react"
import serviceApi from "../../../api/service.api";
import mapPublicService from "../utils/mapPublicService";

const usePublicService = (slug) => {
    const [result, setResult] = useState({
        service: null,
        error: null,
        isLoading: true,
    });
    useEffect(() => {
        let isCancelled = false;

        const loadService = async() => {
            try{
                const response = await serviceApi.getPublicServiceBySlug(slug);
                if(isCancelled) return;
                setResult({
                    service: mapPublicService(response.data),
                    error: null,
                    isLoading: false,
                });
            }catch(error){
                if (isCancelled) return;
                setResult({
                    service: null,
                    error: error,
                    isLoading: false,
                })
            }
        };

        if(slug){
            loadService();
        }
        return() => {
            isCancelled = true;
        };
    }, [slug]);

    const isCurrentResult = result.service?.slug === slug || result.error !== null;

    return {
        service: isCurrentResult ? result.service : null,
        error: isCurrentResult ? result.error : null,
        isLoading: !isCurrentResult
    };
};

export default usePublicService;