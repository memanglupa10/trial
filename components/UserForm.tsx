import React, { useState } from 'react';
import { FORM_CONFIG } from '../constants';
import { FormState, FormErrors, FieldType } from '../types';
import { FileUpload } from './FileUpload';
import { submitForm } from '../services/api';
import { Loader2, CheckCircle, Send, ArrowLeft } from 'lucide-react';

export const UserForm: React.FC = () => {
  const [formState, setFormState] = useState<FormState>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  const handleInputChange = (id: string, value: string | File | null) => {
    setFormState(prev => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    FORM_CONFIG.forEach(field => {
      const value = formState[field.id];
      if (field.required) {
        if (!value || (typeof value === 'string' && value.trim() === '')) {
          newErrors[field.id] = `${field.label} wajib diisi.`;
          isValid = false;
        }
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitSuccess(null);

    if (!validate()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await submitForm(formState);
      setSubmitSuccess(response.message);
      setFormState({});
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error(error);
      alert('Terjadi kesalahan saat mengirim data.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderField = (field: typeof FORM_CONFIG[0]) => {
    const error = errors[field.id];
    const value = formState[field.id] as string | File | null;

    if (field.type === FieldType.FILE) {
      return (
        <FileUpload
          key={field.id}
          id={field.id}
          label={field.label}
          accept={field.accept}
          required={field.required}
          value={value as File | null}
          error={error}
          helperText={field.helperText}
          onChange={(file) => handleInputChange(field.id, file)}
        />
      );
    }

    if (field.type === FieldType.RADIO) {
       return (
        <div key={field.id} className="mb-6">
           <label className="block text-sm font-semibold text-gray-700 mb-2">
            {field.label} {field.required && <span className="text-red-500">*</span>}
          </label>
          <div className="space-y-2">
            {field.options?.map(opt => (
               <label key={opt.value} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                 <input
                   type="radio"
                   name={field.id}
                   value={opt.value}
                   checked={value === opt.value}
                   onChange={(e) => handleInputChange(field.id, e.target.value)}
                   className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                 />
                 <span className="text-gray-900 text-sm font-medium">{opt.label}</span>
               </label>
            ))}
          </div>
          {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
       )
    }

    return (
      <div key={field.id} className="mb-6">
        <label htmlFor={field.id} className="block text-sm font-semibold text-gray-700 mb-2">
          {field.label} {field.required && <span className="text-red-500">*</span>}
        </label>
        
        {field.type === FieldType.TEXTAREA ? (
          <textarea
            id={field.id}
            rows={4}
            className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:outline-none transition-shadow
              ${error ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-100'}
            `}
            placeholder={field.placeholder}
            value={(value as string) || ''}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
          />
        ) : field.type === FieldType.SELECT ? (
          <div className="relative">
             <select
               id={field.id}
               className={`w-full px-4 py-3 rounded-lg border appearance-none focus:ring-2 focus:outline-none transition-shadow bg-white
                ${error ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-100'}
               `}
               value={(value as string) || ''}
               onChange={(e) => handleInputChange(field.id, e.target.value)}
             >
               <option value="" disabled>{field.placeholder}</option>
               {field.options?.map(opt => (
                 <option key={opt.value} value={opt.value}>{opt.label}</option>
               ))}
             </select>
             <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
             </div>
          </div>
        ) : (
          <input
            id={field.id}
            type="text"
            className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:outline-none transition-shadow
              ${error ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-100'}
            `}
            placeholder={field.placeholder}
            value={(value as string) || ''}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
          />
        )}
        
        {field.helperText && !error && (
          <p className="mt-1 text-xs text-gray-500">{field.helperText}</p>
        )}
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  };

  return (
    <div className="max-w-xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Formulir Pelaporan</h1>
        <p className="mt-2 text-sm text-gray-600">
          Silakan lengkapi data di bawah ini dan unggah bukti pendukung.
        </p>
      </div>

      {/* Success Message */}
      {submitSuccess && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-6 flex flex-col items-center text-center animate-fade-in-up">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-lg font-bold text-green-900">Berhasil!</h3>
          <p className="text-green-800">{submitSuccess}</p>
          <button 
            onClick={() => setSubmitSuccess(null)}
            className="mt-4 text-sm font-medium text-green-700 hover:text-green-900 underline flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-1"/> Kirim laporan baru
          </button>
        </div>
      )}

      {/* Form Card */}
      {!submitSuccess && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="h-2 bg-blue-600 w-full"></div>
          <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            
            {FORM_CONFIG.map(field => renderField(field))}

            {/* Submit Action */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all shadow-lg shadow-blue-500/30
                  ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:-translate-y-0.5'}
                `}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5" />
                    Mengirim Data...
                  </>
                ) : (
                  <>
                    Submit Laporan
                    <Send className="ml-2 h-5 w-5" />
                  </>
                )}
              </button>
              <p className="mt-4 text-center text-xs text-gray-400">
                Data Anda akan diproses secara aman.
              </p>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
