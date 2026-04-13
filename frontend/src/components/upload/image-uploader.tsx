"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, FileImage } from "lucide-react";

interface ImageUploaderProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
}

export function ImageUploader({ file, onFileChange }: ImageUploaderProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFileChange(acceptedFiles[0]);
      }
    },
    [onFileChange]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/dicom": [".dcm"],
    },
    maxFiles: 1,
    maxSize: 50 * 1024 * 1024, // 50MB
  });

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Upload Medical Image</h2>
      <p className="text-sm text-muted-foreground mb-4">
        Upload an X-ray, CT scan, or ultrasound image (PNG, JPEG, DICOM — max 50 MB).
      </p>

      {file ? (
        <div className="flex items-center gap-4 p-4 border rounded-lg bg-muted/50">
          <FileImage className="w-8 h-8 text-primary" />
          <div className="flex-1">
            <p className="text-sm font-medium">{file.name}</p>
            <p className="text-xs text-muted-foreground">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
          <button
            onClick={() => onFileChange(null)}
            className="p-1 rounded hover:bg-muted"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${
            isDragActive
              ? "border-primary bg-primary/5"
              : "border-muted-foreground/25 hover:border-primary/50"
          }`}
        >
          <input {...getInputProps()} />
          <Upload className="w-10 h-10 mx-auto mb-4 text-muted-foreground" />
          <p className="text-sm font-medium">
            {isDragActive
              ? "Drop the image here..."
              : "Drag & drop a medical image, or click to select"}
          </p>
        </div>
      )}
    </div>
  );
}
