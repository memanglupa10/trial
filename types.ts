export enum FieldType {
  TEXT = 'text',
  TEXTAREA = 'textarea',
  SELECT = 'select',
  RADIO = 'radio',
  FILE = 'file'
}

export interface Option {
  label: string;
  value: string;
}

export interface FormFieldConfig {
  id: string;
  label: string;
  type: FieldType;
  required: boolean;
  placeholder?: string;
  options?: Option[]; // For select/radio
  accept?: string; // For file inputs
  helperText?: string;
}

export interface FormState {
  [key: string]: string | File | null;
}

export interface FormErrors {
  [key: string]: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
}

export interface FileMetadata {
  originalName: string;
  size: number;
  type: string;
}

export interface Submission {
  id: string;
  timestamp: string;
  answers: Record<string, string>;
  files: Record<string, FileMetadata>;
}
