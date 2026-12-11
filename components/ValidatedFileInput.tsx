"use client";

import { useState } from "react";
import { AlertCircle } from "lucide-react";

interface ValidatedFileInputProps {
  name: string;
  accept?: string;
  required?: boolean;
  maxSizeMB?: number;
  className?: string;
  helperText?: string;
}

export default function ValidatedFileInput({
  name,
  accept = "image/*",
  required = false,
  maxSizeMB = 1,
  className = "",
  helperText,
}: ValidatedFileInputProps) {
  const [error, setError] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    const file = e.target.files?.[0];
    if (!file) return;

    const maxBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxBytes) {
      const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
      setError(`Ukuran file terlalu besar (${sizeMB} MB). Maksimal ${maxSizeMB} MB.`);
      e.target.value = "";
    }
  };

  return (
    <div>
      <input
        type="file"
        name={name}
        accept={accept}
        required={required}
        onChange={handleChange}
        className={className}
      />
      {error ? (
        <p className="text-xs text-red-600 mt-1.5 font-bold flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {error}
        </p>
      ) : (
        helperText && <p className="text-[10px] text-slate-400 mt-1.5 font-medium">{helperText}</p>
      )}
    </div>
  );
}