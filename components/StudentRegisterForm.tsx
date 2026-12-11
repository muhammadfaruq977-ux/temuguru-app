"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, UserPlus, AlertCircle, Loader2 } from "lucide-react";

interface StudentRegisterFormProps {
  registerAction: (formData: FormData) => Promise<void>;
  errorParam?: string;
}

export default function StudentRegisterForm({
  registerAction,
  errorParam,
}: StudentRegisterFormProps) {
  const [step, setStep] = useState<number>(1);
  const [stepError, setStepError] = useState<string>("");
  const [photoError, setPhotoError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // State Step 1
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // State Step 2
  const [gradeClass, setGradeClass] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    setIsSubmitting(false);
  }, [errorParam]);

  // Validasi Foto Maksimal 1 MB (Opsional)
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError("");
    const file = e.target.files?.[0];
    if (!file) return;

    const maxSize = 1 * 1024 * 1024; // 1 MB
    if (file.size > maxSize) {
      const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
      setPhotoError(`Ukuran foto terlalu besar (${sizeInMB} MB). Maksimal ukuran foto adalah 1 MB.`);
      e.target.value = "";
    }
  };

  // Validasi Step 1 sebelum lanjut ke Step 2
  const handleNextStep = () => {
    setStepError("");

    if (!name.trim() || !phone.trim() || !email.trim() || !password.trim()) {
      setStepError("Harap lengkapi Nama Lengkap, Nomor WhatsApp, Email, dan Kata Sandi terlebih dahulu.");
      return;
    }

    if (password.length < 6) {
      setStepError("Kata sandi minimal harus terdiri dari 6 karakter.");
      return;
    }

    setStep(2);
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    setStepError("");

    // Jika user menekan Enter di Step 1, arahkan ke Step 2
    if (step === 1) {
      e.preventDefault();
      handleNextStep();
      return;
    }

    if (!gradeClass.trim() || !address.trim()) {
      e.preventDefault();
      setStepError("Harap lengkapi Kelas / Jenjang dan Alamat Lengkap Anda.");
      return;
    }

    if (photoError || isSubmitting) {
      e.preventDefault();
      return;
    }

    setIsSubmitting(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800 selection:bg-blue-600 selection:text-white overflow-x-hidden relative flex items-center justify-center py-16 px-6">
      
      {/* VIBRANT GLOWING BLOBS BACKGROUND */}
      <div className="absolute top-0 left-1/4 w-[550px] h-[550px] bg-blue-400/40 rounded-full blur-[100px] pointer-events-none z-0"></div>
      <div className="absolute top-[30%] right-10 w-[500px] h-[500px] bg-purple-400/35 rounded-full blur-[100px] pointer-events-none z-0"></div>
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-indigo-400/30 rounded-full blur-[110px] pointer-events-none z-0"></div>

      <div className="max-w-md w-full bg-white/90 backdrop-blur-md border border-slate-100 rounded-[2.5rem] p-8 md:p-10 shadow-xl shadow-blue-900/5 space-y-6 relative z-10">
        <div>
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition-all shadow-2xs mb-4">
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Beranda
          </Link>

          <div className="text-center">
            <Link href="/" className="inline-block mb-2">
              <img src="/logo.png" alt="Logo Temuguru" className="h-12 mx-auto object-contain" />
            </Link>
          </div>

          <div className="text-center mt-2 space-y-1">
            <h1 className="text-2xl font-black text-slate-900">Daftar Akun Siswa</h1>
            <p className="text-xs text-slate-500 font-medium">Buat akun untuk memesan guru privat impianmu.</p>
          </div>
        </div>

        {/* PROGRESS STEP INDIKATOR (2 LANGKAH) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
            <span className={step >= 1 ? "text-blue-600" : ""}>1. Data Diri & Akun</span>
            <span className={step >= 2 ? "text-blue-600" : ""}>2. Profil Belajar & Foto</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden flex gap-1">
            <div className={`h-full transition-all duration-300 rounded-full ${step >= 1 ? "bg-blue-600 w-1/2" : "w-0"}`} />
            <div className={`h-full transition-all duration-300 rounded-full ${step >= 2 ? "bg-blue-600 w-1/2" : "w-0"}`} />
          </div>
        </div>

        <form
          action={registerAction}
          onSubmit={handleFormSubmit}
          encType="multipart/form-data"
          className="space-y-4"
        >
          {(errorParam || stepError) && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-2xs">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>
                {stepError
                  ? stepError
                  : errorParam === "already_exists"
                  ? "Email atau Nomor WhatsApp ini sudah terdaftar! Silakan masuk menggunakan akun Anda."
                  : decodeURIComponent(errorParam || "")}
              </span>
            </div>
          )}

          {/* STEP 1: DATA DIRI & AKUN */}
          <div className={step === 1 ? "space-y-4 block" : "hidden"}>
            <div>
              <label className="text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5 block">Nama Lengkap</label>
              <input
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Budi Santoso"
                required
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-slate-800"
              />
            </div>

            <div>
              <label className="text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5 block">Nomor WhatsApp</label>
              <input
                type="text"
                name="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="08123456789"
                required
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-slate-800"
              />
            </div>

            <div>
              <label className="text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5 block">Alamat Email</label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="budi@email.com"
                required
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-slate-800"
              />
            </div>

            <div>
              <label className="text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5 block">Kata Sandi</label>
              <input
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-slate-800"
              />
            </div>

            <button
              type="button"
              onClick={handleNextStep}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-600/20 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5 mt-2"
            >
              Lanjutkan <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* STEP 2: KELAS, ALAMAT & FOTO PROFIL */}
          <div className={step === 2 ? "space-y-4 block" : "hidden"}>
            <div>
              <label className="text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5 block">Kelas / Jenjang</label>
              <input
                type="text"
                name="class"
                value={gradeClass}
                onChange={(e) => setGradeClass(e.target.value)}
                placeholder="Contoh: Kelas 1 SD, 2 SMP, Umum"
                required
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-slate-800"
              />
            </div>

            {/* INPUT ALAMAT LENGKAP */}
            <div>
              <label className="text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5 block">Alamat Lengkap</label>
              <textarea
                name="address"
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Contoh: Jl. Melati No. 12, RT 03/RW 04, Sidoarjo"
                required
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:border-blue-500 focus:bg-white transition-all resize-none font-medium text-slate-800"
              ></textarea>
            </div>

            {/* INPUT FOTO PROFIL OPSIONAL */}
            <div>
              <label className="text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5 block">
                Foto Profil <span className="text-slate-400 font-normal">(Opsional, Maks. 1 MB)</span>
              </label>
              <input
                type="file"
                name="profilePhoto"
                accept="image/*"
                onChange={handlePhotoChange}
                className="w-full text-xs text-slate-500 file:mr-4 file:py-3 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer bg-slate-50 border border-slate-200 rounded-2xl"
              />
              {photoError ? (
                <p className="text-xs text-red-600 mt-1.5 font-bold flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {photoError}
                </p>
              ) : (
                <p className="text-[10px] text-slate-400 mt-1.5 font-medium">
                  Format JPG/PNG. Ukuran maksimal 1 MB.
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  setStepError("");
                  setStep(1);
                }}
                className="w-1/3 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 font-bold py-4 rounded-2xl transition-all text-sm cursor-pointer"
              >
                Kembali
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-2/3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-600/20 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Mendaftarkan...
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" /> Daftar Akun Baru
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

        <p className="text-center text-xs text-slate-500 font-medium">
          Sudah punya akun? <Link href="/login" className="text-blue-600 font-bold hover:underline">Masuk</Link>
        </p>
      </div>

      {/* FLOATING WHATSAPP BUTTON (POJOK KANAN BAWAH) */}
      <a 
        href="https://wa.me/6281217368545?text=Halo%20Admin%20Temuguru,%20saya%20ingin%20bertanya%20mengenai%20pendaftaran%20akun%20siswa." 
        target="_blank" 
        rel="noopener noreferrer" 
        aria-label="Hubungi Admin via WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 group cursor-pointer"
      >
        <svg className="w-7 h-7 fill-white" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.124-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
        </svg>
        <span className="absolute right-full mr-3 bg-white text-slate-800 text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg border border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          Butuh Bantuan? Chat Admin
        </span>
      </a>

    </div>
  );
}