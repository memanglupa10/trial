import { FormState, ApiResponse, Submission, FileMetadata } from '../types';
import { FORM_CONFIG, MAX_FILE_SIZE_BYTES } from '../constants';

const STORAGE_KEY = 'evidence_app_submissions';

/**
 * Simulates a backend API call.
 */
export const submitForm = async (data: FormState): Promise<ApiResponse> => {
  return new Promise((resolve, reject) => {
    console.log("🚀 Preparing Submission...");

    // Simulate backend validation
    for (const key of Object.keys(data)) {
      const value = data[key];
      if (value instanceof File && value.size > MAX_FILE_SIZE_BYTES) {
        reject(new Error(`File ${value.name} melebihi batas 10MB (Backend Validation)`));
        return;
      }
    }

    setTimeout(() => {
      try {
        const submissionId = Math.random().toString(36).substring(7).toUpperCase();
        const timestamp = new Date().toISOString();
        
        const answers: Record<string, string> = {};
        const files: Record<string, FileMetadata> = {};

        Object.keys(data).forEach((key) => {
          const value = data[key];
          
          if (value instanceof File) {
            // Note: In a real app, you'd upload the file and get a URL back.
            // Since we use localStorage here, we only store metadata to avoid quota limits.
            files[key] = {
              originalName: value.name,
              size: value.size,
              type: value.type
            };
          } else if (value !== null) {
            answers[key] = String(value);
          }
        });

        const newSubmission: Submission = {
          id: submissionId,
          timestamp,
          answers,
          files
        };

        // Save to localStorage
        const existingData = localStorage.getItem(STORAGE_KEY);
        const submissions: Submission[] = existingData ? JSON.parse(existingData) : [];
        submissions.unshift(newSubmission); // Add to top
        localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));

        resolve({
          success: true,
          message: `Laporan berhasil dikirim! ID: ${submissionId}`
        });
      } catch (error) {
        console.error(error);
        reject(new Error('Gagal menyimpan data ke server.'));
      }
    }, 1000);
  });
};

export const getSubmissions = async (): Promise<Submission[]> => {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      const data = localStorage.getItem(STORAGE_KEY);
      resolve(data ? JSON.parse(data) : []);
    }, 500);
  });
};

export const clearSubmissions = async (): Promise<void> => {
  localStorage.removeItem(STORAGE_KEY);
};
