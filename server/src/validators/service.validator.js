const ALLOWED_ICONS = ['shield-check', 'bird', 'bug'];

const CREATE_FIELDS = ['title', 'slug', 'description', 'icon', 'displayOrder'];

const UPDATE_FIELDS = ['title', 'description', 'icon', 'displayOrder'];

const validateFields = (data, allowedFields) => {
    if(!data || typeof data !== 'object' || Array.isArray(data)){
        return ['Invalid request data.'];
    }
    const unsupportedFields = Object.keys(data).filter((field) => !allowedFields.includes(field));
    if(unsupportedFields.length > 0){
        return [`Unsupported fields: ${unsupportedFields.join(', ')}.`,];
    }
    return [];
};

const validateTitle = (title) => {
    return (
        typeof title === 'string' && title.trim().length > 0 && title.trim().length <= 100
    );
};

const validateSlug = (slug) => {
    return(
        typeof slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
    );
};

const validateDescription = (description) => {
    return(
        typeof description === 'string' && description.trim().length > 0 && description.trim().length <= 500
    );
};

const validateIcon = (icon) => {
    return(
        typeof icon === 'string' && ALLOWED_ICONS.includes(icon)
    );
};

const validateDisplayOrder = (displayOrder) => {
    return(
        Number.isInteger(displayOrder) && displayOrder >= 0
    );
};

export const validateCreateService = (data) => {
    const errors = validateFields(data, CREATE_FIELDS);
    if(errors.length > 0){
        return errors;
    }
    if(!validateTitle(data.title)){
        errors.push('Title must be a non-empty string of at most 100 characters.');
    }
    if(!validateSlug(data.slug)){
        errors.push('Slug must contain lowercase letters, numbers and hyphens only.');
    }
    if(!validateDescription(data.description)){
        errors.push('Description must be a non-empty string of at most 500 characters.')
    }
    if(!validateIcon(data.icon)){
        errors.push('Unsupported service icon.');
    }
    if(data.displayOrder !== undefined && !validateDisplayOrder(data.displayOrder)){
        errors.push('Display order must be a non-negative integer.')
    }
    return errors;
}

export const validateUpdateService = (data) => {
    const errors = validateFields(data, UPDATE_FIELDS);
    if(errors.length > 0){
        return errors;
    }
    if(Object.keys(data).length === 0){
        errors.push('At least one field must be provided.');
        return errors;
    }
    if(data.title !== undefined && !validateTitle(data.title)){
        errors.push('Title must be a non-empty string of at most 100 characters.');
    }
    if(data.description !== undefined && !validateDescription(data.description)){
        errors.push('Description must be a non-empty string of at most 500 characters.');
    }
    if(data.icon !== undefined && !validateIcon(data.icon)){
        errors.push('Unsupported service icon.');
    }
    if(data.displayOrder !== undefined && !validateDisplayOrder(data.displayOrder)){
        errors.push('Display order must be a non-negative integer.')
    }
    return errors;
}

export const validateServiceStatus = (data) => {
    const errors = validateFields(data, ['isActive']);
    if(errors.length > 0){
        return errors;
    }
    if(typeof data.isActive !== 'boolean'){
        errors.push('isActive must be true or false.')
    }
    return errors;
}

export const validateReorderServices = (data) => {
    const errors = validateFields(data, ['items']);
    if(errors.length > 0){
        return errors;
    }
    if(!Array.isArray(data.items) || data.items.length === 0){
        return ['Items must be a non-empty array.'];
    }
    const ids = data.items.map((item) => item?.id);
    if(ids.some((id) => typeof id !== 'string' || !/^[a-fA-F0-9]{24}$/.test(id))){
        errors.push('Every item must contain a valid service ID.');
    }
    if(new Set(ids).size !== ids.length){
        errors.push('Duplicate service IDs are not allowed.')
    }
    if(data.items.some((item) => !Number.isInteger(item?.displayOrder) || item.displayOrder < 0)){
        errors.push('Every display order must be a non-negative integer.')
    }
    return errors;
}