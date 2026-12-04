import { ChevronDown, ChevronUp, Pencil, Power } from "lucide-react";

import Button from "../../../components/ui/button/Button";
import Card from "../../../components/ui/card/Card";
import serviceIcons from "../config/service-icons";
import ServiceStatusBadge from "./ServiceStatusBadge";

const ServicesTable = ({
    services,
    onEdit,
    onToggleStatus,
    onMoveUp,
    onMoveDown,
    isUpdatingStatus,
    isReordering,
}) => {
    return (
        <Card className="overflow-hidden p-0!">
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="border-b border-gray-200 bg-gray-50">
                        <tr>
                            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">Service</th>
                            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">Slug</th>
                            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">Order</th>
                            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">Status</th>
                            <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {services.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="px-6 py-10 text-center text-sm text-gray-500">No services found.</td>
                            </tr>
                        ) : (
                            services.map((service, index) => {
                                const Icon = serviceIcons[service.icon];

                                return (
                                    <tr key={service.id} className="transition hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                                                    {Icon && (
                                                        <Icon size={20} className="text-gray-700"/>
                                                    )}
                                                </div>

                                                <div>
                                                    <p className="text-sm font-medium text-gray-900">{service.title}</p>
                                                    <p className="mt-1 text-xs text-gray-500">{service.description}</p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4">
                                            <span className="text-sm text-gray-600">{service.slug}</span>
                                        </td>

                                        <td className="px-6 py-4">
                                            <span className="text-sm text-gray-700">{service.displayOrder}</span>
                                        </td>

                                        <td className="px-6 py-4">
                                            <ServiceStatusBadge isActive={service.isActive}/>
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex justify-end gap-1">
                                                <Button variant="ghost" size="sm" onClick={() => onMoveUp(index)} disabled={index === 0 || isReordering} aria-label={`Move ${service.title} up`} title="Move up" className="p-2!">
                                                    <ChevronUp size={18}/>
                                                </Button>
                                                <Button variant="ghost" size="sm" onClick={() => onMoveDown(index)} disabled={index === services.length - 1 || isReordering} aria-label={`Move ${service.title} down`} title="Move down" className="p-2!">
                                                    <ChevronDown size={18}/>
                                                </Button>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex justify-end gap-1">
                                                <Button onClick={() => onEdit(service)} className="px-3 py-2 text-xs">
                                                    <Pencil size={14} />
                                                    Edit
                                                </Button>

                                                <Button
                                                    onClick={() =>
                                                        onToggleStatus(service)
                                                    }
                                                    disabled={isUpdatingStatus}
                                                    className="px-3 py-2 text-xs"
                                                >
                                                    <Power size={14} />
                                                    {service.isActive
                                                        ? "Deactivate"
                                                        : "Activate"}
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default ServicesTable;