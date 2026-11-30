const mapService = (service) => {
    if(!service) return null;
    return{
        id: service._id.toString(),
        title: service.title,
        slug: service.slug,
        description: service.description,
        icon: service.icon,
        isActive: service.isActive,
        displayOrder: service.displayOrder,
        createdAt: service.createdAt,
        updatedAt: service.updatedAt,
    };
};

export default mapService;