import React, { useEffect, useState } from 'react';
import { getSubmissions, clearSubmissions } from '../services/api';
import { Submission, FileMetadata } from '../types';
import { FORM_CONFIG } from '../constants';
import { Loader2, Trash2, FileIcon, AlertTriangle, LogOut } from 'lucide-react';

interface AdminDashboardProps {
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    const data = await getSubmissions();
    setSubmissions(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleClear = async () => {
    if (confirm('Apakah Anda yakin ingin menghapus semua data laporan?')) {
      await clearSubmissions();
      loadData();
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
        <p className="text-gray-500">Memuat data laporan...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Admin</h1>
          <p className="text-gray-600 text-sm mt-1">
            Total Laporan Masuk: <span className="font-semibold text-blue-600">{submissions.length}</span>
          </p>
        </div>
        
        <div className="flex items-center gap-3">
            {submissions.length > 0 && (
            <button
                onClick={handleClear}
                className="flex items-center px-4 py-2 bg-white border border-red-200 text-red-600 rounded-lg hover:bg-red-50 hover:border-red-300 transition-colors text-sm font-medium shadow-sm"
            >
                <Trash2 className="w-4 h-4 mr-2" />
                Hapus Data
            </button>
            )}
            <button
                onClick={onLogout}
                className="flex items-center px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors text-sm font-medium shadow-sm"
            >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
            </button>
        </div>
      </div>

      {submissions.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <FileIcon className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900">Belum ada laporan</h3>
          <p className="text-gray-500 mt-1">Data yang disubmit user akan muncul di sini.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-40">
                    ID / Waktu
                  </th>
                  {FORM_CONFIG.filter(f => f.type !== 'file').map(field => (
                    <th key={field.id} scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[150px]">
                      {field.label}
                    </th>
                  ))}
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Evidence
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {submissions.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-gray-900">#{item.id}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {new Date(item.timestamp).toLocaleString('id-ID', {
                          day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                        })}
                      </div>
                    </td>
                    
                    {FORM_CONFIG.filter(f => f.type !== 'file').map(field => (
                      <td key={field.id} className="px-6 py-4">
                        <div className="text-sm text-gray-900 line-clamp-2 max-w-xs" title={item.answers[field.id] || '-'}>
                          {item.answers[field.id] || <span className="text-gray-400 italic">-</span>}
                        </div>
                      </td>
                    ))}

                    <td className="px-6 py-4 whitespace-nowrap">
                      {Object.keys(item.files).length > 0 ? (
                        <div className="flex flex-col gap-2">
                          {Object.entries(item.files).map(([key, file]: [string, FileMetadata]) => (
                            <div key={key} className="flex items-center text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded border border-blue-100 max-w-[200px]">
                              <FileIcon className="w-3 h-3 mr-1.5 flex-shrink-0" />
                              <span className="truncate flex-1">{file.originalName}</span>
                              <span className="ml-1 text-blue-400 opacity-70">
                                ({(file.size / 1024 / 1024).toFixed(1)}MB)
                              </span>
                            </div>
                          ))}
                          <div className="flex items-center text-[10px] text-orange-600 mt-1">
                             <AlertTriangle className="w-3 h-3 mr-1" />
                             <span>File fisik tidak disimpan (Demo)</span>
                          </div>
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
