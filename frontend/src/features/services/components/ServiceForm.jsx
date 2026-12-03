import { useState } from "react";

import Button from "../../../components/ui/button/Button";
import Card from "../../../components/ui/card/Card";
import Field from "../../../components/ui/form/Field";
import Input from "../../../components/ui/form/Input";
import Select from "../../../components/ui/form/Select";
import Textarea from "../../../components/ui/form/Textarea";

const createSlug = (value) => {
    return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
};

const ServiceForm = ({
    service = null,
    onSubmit,
    onCancel,
    isSubmitting = false,
    error = null,
}) => {
    const isEditing = Boolean(service);

    const [formData, setFormData] = useState(() => ({
        title: service?.title ?? "",
        slug: service?.slug ?? "",
        description: service?.description ?? "",
        icon: service?.icon ?? "shield-check",
        displayOrder: service?.displayOrder ?? 0,
    }));

    const [errors, setErrors] = useState({});

    // Handle changes to form fields.
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
            ...(name === "title" && !isEditing
                ? { slug: createSlug(value) }
                : {}),
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: "",
            ...(name === "title" && !isEditing
                ? { slug: "" }
                : {}),
        }));
    };

    // Allow manual slug editing during service creation.
    const handleSlugChange = (event) => {
        const value = createSlug(event.target.value);

        setFormData((previous) => ({
            ...previous,
            slug: value,
        }));

        setErrors((previous) => ({
            ...previous,
            slug: "",
        }));
    };

    // Validate form data before submission.
    const validateForm = () => {
        const newErrors = {};

        if (!formData.title.trim()) {
            newErrors.title = "Service title is required.";
        } else if (formData.title.trim().length > 100) {
            newErrors.title = "Title cannot exceed 100 characters.";
        }

        if (!isEditing) {
            if (!formData.slug.trim()) {
                newErrors.slug = "Service slug is required.";
            } else if (
                !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(formData.slug)
            ) {
                newErrors.slug =
                    "Enter a valid slug using lowercase letters, numbers and hyphens.";
            }
        }

        if (!formData.description.trim()) {
            newErrors.description = "Description is required.";
        } else if (formData.description.trim().length > 500) {
            newErrors.description =
                "Description cannot exceed 500 characters.";
        }

        if (!formData.icon) {
            newErrors.icon = "Please select an icon.";
        }

        const displayOrder = Number(formData.displayOrder);

        if (
            formData.displayOrder === "" ||
            !Number.isInteger(displayOrder) ||
            displayOrder < 0
        ) {
            newErrors.displayOrder =
                "Display order must be a non-negative integer.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Prepare and submit validated data.
    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!validateForm()) return;

        const payload = {
            title: formData.title.trim(),
            description: formData.description.trim(),
            icon: formData.icon,
            displayOrder: Number(formData.displayOrder),
        };

        if (!isEditing) {
            payload.slug = formData.slug.trim();
        }

        try {
            await onSubmit(payload);
        } catch {
            // The parent handles API errors and displays them through the error prop.
        }
    };

    return (
        <Card>
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900">
                    {isEditing ? "Edit Service" : "Create Service"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    {isEditing
                        ? "Update the service information."
                        : "Add a new service to the platform."}
                </p>
            </div>

            {error && (
                <div
                    role="alert"
                    className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                    {error.message || "Unable to save service."}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Service Title */}
                <Field
                    id="title"
                    label="Service Title"
                    required
                    error={errors.title}
                >
                    <Input
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="e.g. General Pest Control"
                        maxLength={100}
                        required
                    />
                </Field>

                {/* Service Slug */}
                <Field
                    id="slug"
                    label="Service Slug"
                    required={!isEditing}
                    error={errors.slug}
                    hint={
                        isEditing
                            ? "Slugs cannot be changed after creation."
                            : "Generated from the title. You can edit it before saving."
                    }
                >
                    <Input
                        id="slug"
                        name="slug"
                        value={formData.slug}
                        onChange={handleSlugChange}
                        placeholder="general-pest-control"
                        disabled={isEditing}
                        required={!isEditing}
                    />
                </Field>

                {/* Description */}
                <Field
                    id="description"
                    label="Description"
                    required
                    error={errors.description}
                >
                    <Textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe this service..."
                        rows={4}
                        maxLength={500}
                        required
                    />
                </Field>

                {/* Icon */}
                <Field
                    id="icon"
                    label="Service Icon"
                    required
                    error={errors.icon}
                >
                    <Select
                        id="icon"
                        name="icon"
                        value={formData.icon}
                        onChange={handleChange}
                        required
                    >
                        <option value="shield-check">
                            Shield Check
                        </option>

                        <option value="bird">
                            Bird
                        </option>

                        <option value="bug">
                            Bug
                        </option>
                    </Select>
                </Field>

                {/* Display Order */}
                <Field
                    id="displayOrder"
                    label="Display Order"
                    required
                    error={errors.displayOrder}
                    hint="Lower numbers appear first."
                >
                    <Input
                        id="displayOrder"
                        name="displayOrder"
                        type="number"
                        value={formData.displayOrder}
                        onChange={handleChange}
                        min="0"
                        step="1"
                        required
                    />
                </Field>

                {/* Form Actions */}
                <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                    <Button
                        type="button"
                        onClick={onCancel}
                        disabled={isSubmitting}
                        className="bg-gray-100 text-gray-700 hover:bg-gray-200"
                    >
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        loading={isSubmitting}
                        disabled={isSubmitting}
                    >
                        {isEditing
                            ? "Save Changes"
                            : "Create Service"}
                    </Button>
                </div>
            </form>
        </Card>
    );
};

export default ServiceForm;