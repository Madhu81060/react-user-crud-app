import { FieldConfig } from '../types/user';

export const userFormFields: FieldConfig[] = [
  {
    name: 'first_name',
    label: 'First Name',
    type: 'text',
    placeholder: 'Enter first name',
    required: true,
    validation: (value: string) => {
      if (!value.trim()) return 'First name is required';
      if (value.trim().length < 2) return 'First name must be at least 2 characters';
      if (!/^[a-zA-Z\s-']+$/.test(value)) return 'First name can only contain letters, spaces, hyphens, and apostrophes';
      return null;
    },
  },
  {
    name: 'last_name',
    label: 'Last Name',
    type: 'text',
    placeholder: 'Enter last name',
    required: true,
    validation: (value: string) => {
      if (!value.trim()) return 'Last name is required';
      if (value.trim().length < 2) return 'Last name must be at least 2 characters';
      if (!/^[a-zA-Z\s-']+$/.test(value)) return 'Last name can only contain letters, spaces, hyphens, and apostrophes';
      return null;
    },
  },
  {
    name: 'phone_number',
    label: 'Phone Number',
    type: 'tel',
    placeholder: 'Enter phone number',
    required: true,
    validation: (value: string) => {
      if (!value.trim()) return 'Phone number is required';
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      if (!phoneRegex.test(value)) return 'Please enter a valid phone number';
      const digitsOnly = value.replace(/\D/g, '');
      if (digitsOnly.length < 10) return 'Phone number must be at least 10 digits';
      return null;
    },
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'Enter email address',
    required: true,
    validation: (value: string) => {
      if (!value.trim()) return 'Email is required';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) return 'Please enter a valid email address';
      return null;
    },
  },
];
