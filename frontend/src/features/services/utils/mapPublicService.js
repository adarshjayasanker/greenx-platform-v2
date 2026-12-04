import serviceIcons from "../config/service-icons";

const mapPublicService = (service) => {
    return {
        ...service,
        icon: serviceIcons[service.icon] ?? null,
    };
};

export default mapPublicService;