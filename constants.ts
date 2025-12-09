import { FieldType, FormFieldConfig } from './types';

// This configuration allows for easy editing of question labels and types
export const FORM_CONFIG: FormFieldConfig[] = [
  {
    id: 'question_1',
    label: 'Pertanyaan 1: Deskripsi Masalah',
    type: FieldType.TEXTAREA,
    required: true,
    placeholder: 'Jelaskan detail masalah di sini...',
    helperText: 'Wajib diisi.'
  },
  {
    id: 'question_2',
    label: 'Pertanyaan 2: Lokasi Kejadian',
    type: FieldType.TEXT,
    required: true,
    placeholder: 'Contoh: Lantai 3, Ruang Server',
  },
  {
    id: 'question_3',
    label: 'Pertanyaan 3: Catatan Tambahan',
    type: FieldType.TEXTAREA, // Can be changed to TEXT based on requirement
    required: false,
    placeholder: 'Opsional',
  },
  {
    id: 'question_choice',
    label: 'Kategori Laporan',
    type: FieldType.SELECT, // Change to RADIO to switch UI
    required: true,
    placeholder: 'Pilih salah satu opsi',
    options: [
      { label: 'Kerusakan Hardware', value: 'hardware' },
      { label: 'Masalah Jaringan', value: 'network' },
      { label: 'Bug Aplikasi', value: 'software' },
      { label: 'Lainnya', value: 'other' },
    ]
  },
  {
    id: 'evidence',
    label: 'Upload Evidence (Foto/Video)',
    type: FieldType.FILE,
    required: true,
    accept: 'image/jpeg,image/png,image/jpg,video/mp4,video/quicktime', // .mov is video/quicktime
    helperText: 'Maksimal 10 MB. Format: JPG, PNG, MP4, MOV.'
  }
];

export const MAX_FILE_SIZE_MB = 10;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
