export interface User {
  id?: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  email: string;
  created_at?: string;
  updated_at?: string;
}

export type FieldType = 'text' | 'email' | 'tel' | 'number' | 'date' | 'textarea';

export interface FieldConfig {
  name: keyof User;
  label: string;
  type: FieldType;
  placeholder: string;
  required: boolean;
  validation?: (value: string) => string | null;
}

export interface FormErrors {
  [key: string]: string;
}
