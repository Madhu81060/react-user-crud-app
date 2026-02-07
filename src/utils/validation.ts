import { FormErrors, User } from '../types/user';
import { userFormFields } from '../config/formConfig';

export const validateForm = (formData: Partial<User>): FormErrors => {
  const errors: FormErrors = {};

  userFormFields.forEach((field) => {
    const value = formData[field.name] as string || '';

    if (field.required && !value.trim()) {
      errors[field.name] = `${field.label} is required`;
    } else if (field.validation && value.trim()) {
      const error = field.validation(value);
      if (error) {
        errors[field.name] = error;
      }
    }
  });

  return errors;
};

export const hasErrors = (errors: FormErrors): boolean => {
  return Object.keys(errors).length > 0;
};
