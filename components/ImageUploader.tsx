import React, { useCallback, useRef } from 'react';
import { UploadedFile } from '../types';

interface ImageUploaderProps {
  label: string;
  subLabel?: string;
  images: UploadedFile[];
  onUpload: (files: UploadedFile[]) => void;
  onRemove: (id: string) => void;
  multiple?: boolean;
  maxFiles?: number;
  promptValue: string;
  onPromptChange: (text: string) => void;
  promptPlaceholder?: string;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({
  label,
  subLabel,
  images,
  onUpload,
  onRemove,
  multiple = false,
  maxFiles = 1,
  promptValue,
  onPromptChange,
  promptPlaceholder = "Add specific details or paste image here..."
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const processFiles = useCallback((fileList: File[]) => {
    const newFiles: UploadedFile[] = [];
    
    // Enforce max files limit relative to existing images
    const remainingSlots = maxFiles - images.length;
    if (remainingSlots <= 0) return;
    
    const filesToProcess = fileList.slice(0, remainingSlots);

    let processedCount = 0;

    filesToProcess.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const rawBase64 = base64String.split(',')[1];
        
        newFiles.push({
          id: Math.random().toString(36).substring(7),
          data: rawBase64,
          mimeType: file.type,
          name: file.name,
        });

        processedCount++;
        if (processedCount === filesToProcess.length) {
          onUpload(newFiles);
        }
      };
      reader.readAsDataURL(file);
    });
  }, [images.length, maxFiles, onUpload]);

  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = event.target.files;
      if (!files) return;
      const fileList = Array.from(files) as File[];
      processFiles(fileList);
      event.target.value = '';
    },
    [processFiles]
  );

  const handlePaste = useCallback((event: React.ClipboardEvent) => {
    const items = event.clipboardData.items;
    const files: File[] = [];
    
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        const file = items[i].getAsFile();
        if (file) files.push(file);
      }
    }

    if (files.length > 0) {
      event.preventDefault();
      processFiles(files);
    }
    // If no files, let the default paste happen (text into textarea)
  }, [processFiles]);

  return (
    <div className="mb-6">
      <div className="flex justify-between items-baseline mb-2">
        <label className="block text-sm font-medium text-gray-300">{label}</label>
        {subLabel && <span className="text-xs text-gray-500">{subLabel}</span>}
      </div>

      <div 
        ref={containerRef}
        className="bg-gray-800/50 rounded-lg p-2 border border-gray-700 focus-within:ring-2 focus-within:ring-primary-500/50 focus-within:border-primary-500 transition-all"
      >
        {/* Image Grid */}
        <div className="grid grid-cols-3 gap-2 mb-2">
          {images.map((img) => (
            <div key={img.id} className="relative group aspect-square bg-gray-800 rounded-md overflow-hidden border border-gray-600">
              <img
                src={`data:${img.mimeType};base64,${img.data}`}
                alt={img.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(img.id);
                }}
                className="absolute top-1 right-1 bg-black/70 hover:bg-red-600 text-white p-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          ))}
          
          {images.length < maxFiles && (
            <label className="flex flex-col items-center justify-center aspect-square border border-dashed border-gray-600 rounded-md cursor-pointer hover:border-primary-500 hover:bg-gray-800 transition-colors bg-gray-900/30">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
              </svg>
              <input
                type="file"
                className="hidden"
                accept="image/*"
                multiple={multiple}
                onChange={handleFileChange}
              />
            </label>
          )}
        </div>

        {/* Text Input Area */}
        <textarea
          ref={textAreaRef}
          value={promptValue}
          onChange={(e) => onPromptChange(e.target.value)}
          onPaste={handlePaste}
          placeholder={promptPlaceholder}
          className="w-full bg-transparent text-sm text-gray-200 placeholder-gray-500 focus:outline-none resize-none border-t border-gray-700/50 pt-2 min-h-[60px]"
        />
      </div>
    </div>
  );
};

export default ImageUploader;