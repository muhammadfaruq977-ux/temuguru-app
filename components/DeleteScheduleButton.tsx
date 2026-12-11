"use client";

import { useState, useTransition } from "react";
import { Trash2, AlertTriangle, Loader2, X } from "lucide-react";

interface DeleteScheduleButtonProps {
  scheduleId: string;
  dayName: string;
  timeRange: string;
  deleteAction: (formData: FormData) => Promise<void>;
}

export default function DeleteScheduleButton({
  scheduleId,
  dayName,
  timeRange,
  deleteAction,
}: DeleteScheduleButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleConfirmDelete = () => {
    if (isPending) return;

    startTransition(async () => {
      const formData = new FormData();
      formData.append("schedule_id", scheduleId);
      await deleteAction(formData);
      setIsOpen(false);
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="p-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-colors border border-red-100 cursor-pointer shadow-2xs"
        title="Hapus Jadwal"
      >
        <Trash2 className="w-4 h-4" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-100 rounded-[2rem] max-w-md w-full p-6 md:p-8 shadow-2xl space-y-5 relative animate-in fade-in zoom-in-95 duration-150">
            <button
              type="button"
              disabled={isPending}
              onClick={() => setIsOpen(false)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 text-red-600 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-lg font-black text-slate-900">Hapus Jadwal Mengajar?</h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                Anda akan menghapus slot jadwal hari{" "}
                <span className="font-bold text-slate-800">{dayName}</span> pukul{" "}
                <span className="font-bold text-slate-800">{timeRange} WIB</span>. Siswa tidak lagi dapat memesan pada jam ini.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                disabled={isPending}
                onClick={() => setIsOpen(false)}
                className="w-1/2 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 font-bold text-xs py-3.5 rounded-2xl transition-all cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={isPending}
                onClick={handleConfirmDelete}
                className="w-1/2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 disabled:cursor-not-allowed text-white font-bold text-xs py-3.5 rounded-2xl shadow-lg shadow-red-600/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Menghapus...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" /> Ya, Hapus
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}