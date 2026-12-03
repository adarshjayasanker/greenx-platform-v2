import Badge from "../../../components/ui/badge/Badge";

const ServiceStatusBadge = ({ isActive }) => {
    return (
        <Badge
            variant={isActive ? "primary" : "neutral"}
            className="px-3 py-1 text-xs"
        >
            {isActive ? "Active" : "Inactive"}
        </Badge>
    );
};

export default ServiceStatusBadge;