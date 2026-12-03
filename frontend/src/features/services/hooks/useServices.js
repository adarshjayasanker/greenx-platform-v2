import { useEffect, useState } from "react"
import serviceApi from "../../../api/service.api";

const useServices = () => {
    const [services, setServices] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        let isCancelled = false;
        const loadServices = async() => {
            setIsLoading(true);
            try{
               const response = await serviceApi.getAdminServices();
               if(isCancelled) return;
               setServices(response.data);
               setError(null); 
            }catch(error){
                if(isCancelled) return;
                setError(error);
            }finally{
                if(!isCancelled){
                    setIsLoading(false);
                }
            }
        };
        loadServices();
        return() => {
            isCancelled = true;
        };
    }, [refreshKey]);

    const refreshServices = () => {
        setRefreshKey((previous) => previous + 1);
    };

    return{services, isLoading, error, refreshServices};
};

export default useServices;