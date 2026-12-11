"use client";

import { useState } from "react";

interface CurrencyInputProps {
  name: string;
  placeholder?: string;
  required?: boolean;
  defaultValue?: number;
  className?: string;
  onValueChange?: (rawNumber: number) => void;
}

export default function CurrencyInput({
  name,
  placeholder = "Contoh: 75.000",
  required = false,
  defaultValue,
  className = "",
  onValueChange,
}: CurrencyInputProps) {
  const formatRibuan = (val: string) => {
    const numericString = val.replace(/\D/g, "");
    if (!numericString) return "";
    return numericString.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  const [displayValue, setDisplayValue] = useState<string>(
    defaultValue ? formatRibuan(String(defaultValue)) : ""
  );
  const [rawValue, setRawValue] = useState<string>(
    defaultValue ? String(defaultValue) : ""
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const onlyNumbers = e.target.value.replace(/\D/g, "");
    setRawValue(onlyNumbers);
    setDisplayValue(formatRibuan(onlyNumbers));

    if (onValueChange) {
      onValueChange(Number(onlyNumbers) || 0);
    }
  };

  return (
    <>
      <input
        type="text"
        inputMode="numeric"
        value={displayValue}
        onChange={handleChange}
        placeholder={placeholder}
        required={required}
        className={className}
      />
      {/* Input tersembunyi yang mengirimkan angka murni tanpa titik ke Server Action */}
      <input type="hidden" name={name} value={rawValue} />
    </>
  );
}