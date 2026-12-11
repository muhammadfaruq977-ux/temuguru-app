"use client";

import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";

interface SubmitButtonProps {
  children: React.ReactNode;
  loadingText?: string;
  className?: string;
}

export default function SubmitButton({
  children,
  loadingText = "Menyimpan...",
  className = "",
}: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`${className} disabled:opacity-60 disabled:cursor-not-allowed`}
    >
      {pending ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" /> {loadingText}
        </>
      ) : (
        children
      )}
    </button>
  );
}