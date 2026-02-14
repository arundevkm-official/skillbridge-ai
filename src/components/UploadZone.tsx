'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, CheckCircle, X } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import axios from 'axios';

interface UploadZoneProps {
  onAnalyzeComplete: (data: any) => void;
}

export function UploadZone({ onAnalyzeComplete }: UploadZoneProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setError(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
  });

  const handleAnalyze = async () => {
    if (!file) return;

    setIsUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append('resume', file);
    formData.append('jobTitle', 'Full Stack Developer'); // TODO: Add input for this
    formData.append('location', 'San Francisco, CA');    // TODO: Add input

    try {
      const response = await axios.post('/api/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onAnalyzeComplete(response.data.data);
    } catch (err) {
      console.error(err);
      setError('Failed to analyze. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-6">
      <AnimatePresence>
        {!file ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            {...getRootProps()}
            className={cn(
              "border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-colors duration-200 flex flex-col items-center justify-center min-h-[300px]",
              isDragActive ? "border-purple-500 bg-purple-500/10" : "border-zinc-700 hover:border-zinc-500 hover:bg-zinc-900/50"
            )}
          >
            <input {...getInputProps()} />
            <div className="bg-zinc-800 p-4 rounded-full mb-4">
              <Upload className="w-8 h-8 text-zinc-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Upload your Resume</h3>
            <p className="text-zinc-500">Drag & drop your PDF here, or click to browse</p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 relative overflow-hidden"
          >
            <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-2 right-2 hover:bg-zinc-800"
                onClick={() => setFile(null)}
                disabled={isUploading}
            >
                <X className="w-4 h-4" />
            </Button>
            
            <div className="flex items-center gap-4 mb-6">
                <div className="bg-purple-500/20 p-3 rounded-lg">
                    <FileText className="w-8 h-8 text-purple-400" />
                </div>
                <div>
                    <h3 className="font-semibold text-lg">{file.name}</h3>
                    <p className="text-sm text-zinc-500">{(file.size / 1024 / 1024).toFixed(2)} MB • PDF</p>
                </div>
            </div>

            <Button 
                variant="premium" 
                className="w-full h-12 text-lg"
                onClick={handleAnalyze}
                disabled={isUploading}
            >
                {isUploading ? (
                    <span className="flex items-center gap-2">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                            className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Analyzing Market Gaps...
                    </span>
                ) : (
                    <span className="flex items-center gap-2">
                        Analyze My Skill Gaps <CheckCircle className="w-4 h-4" />
                    </span>
                 )}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
      {error && (
        <p className="text-red-400 text-center text-sm">{error}</p>
      )}
    </div>
  );
}
