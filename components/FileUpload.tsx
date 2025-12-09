import React, { useCallback, useState, useEffect } from 'react';
import { UploadCloud, X, FileVideo, FileImage, AlertCircle } from 'lucide-react';
import { MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB } from '../constants';

interface FileUploadProps {
  id: string;
  label: string;
  accept?: string;
  required?: boolean;
  error?: string;
  value: File | null;
  onChange: (file: File | null) => void;
  helperText?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  id,
  label,
  accept,
  required,
  error,
  value,
  onChange,
  helperText
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileType, setFileType] = useState<'image' | 'video' | null>(null);

  // Create preview URL when value changes
  useEffect(() => {
    if (value) {
      const url = URL.createObjectURL(value);
      setPreviewUrl(url);
      setFileType(value.type.startsWith('video') ? 'video' : 'image');

      // Cleanup
      return () => URL.revokeObjectURL(url);
    } else {
      setPreviewUrl(null);
      setFileType(null);
    }
  }, [value]);

  const validateAndSetFile = (file: File) => {
    // 1. Size Validation
    if (file.size > MAX_FILE_SIZE_BYTES) {
      alert(`File terlalu besar! Maksimal size adalah ${MAX_FILE_SIZE_MB}MB.`);
      return;
    }

    // 2. Type Validation (Double check aside from input 'accept')
    const acceptedTypes = accept?.split(',').map(t => t.trim()) || [];
    // Simple check if accept is provided
    if (acceptedTypes.length > 0) {
      const isTypeValid = acceptedTypes.some(type => {
         // Handle wildcards like image/* if needed, but strict is better here
         if (type.endsWith('/*')) {
             const baseType = type.split('/')[0];
             return file.type.startsWith(baseType);
         }
         return file.type === type || (type === '.mov' && file.type === 'video/quicktime');
      });
      
      if (!isTypeValid && file.type !== 'video/quicktime') { // quicktime often needs explicit check
         alert(`Tipe file tidak didukung. Harap upload: ${accept}`);
         return;
      }
    }

    onChange(file);
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onChange]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const handleRemove = () => {
    onChange(null);
  };

  return (
    <div className="mb-6">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      {!value ? (
        <div
          className={`relative border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center transition-colors cursor-pointer
            ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400 bg-white'}
            ${error ? 'border-red-300 bg-red-50' : ''}
          `}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            id={id}
            type="file"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            accept={accept}
            onChange={handleChange}
          />
          <UploadCloud className={`w-10 h-10 mb-3 ${dragActive ? 'text-blue-500' : 'text-gray-400'}`} />
          <p className="text-sm text-gray-600 font-medium">
            Klik untuk upload atau drag & drop
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {helperText || 'Foto atau Video (Max 10MB)'}
          </p>
        </div>
      ) : (
        <div className="relative border border-gray-200 rounded-lg p-4 bg-white shadow-sm flex items-center gap-4">
            <div className="w-20 h-20 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden flex items-center justify-center relative">
               {fileType === 'image' && previewUrl ? (
                   <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
               ) : (
                   <FileVideo className="w-8 h-8 text-blue-500" />
               )}
            </div>
            
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{value.name}</p>
                <p className="text-xs text-gray-500">
                    {(value.size / (1024 * 1024)).toFixed(2)} MB • {fileType?.toUpperCase()}
                </p>
            </div>

            <button
                type="button"
                onClick={handleRemove}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                aria-label="Remove file"
            >
                <X className="w-5 h-5" />
            </button>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
        </div>
      )}
    </div>
  );
};
