import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { createClient as createSupabaseAdmin } from "@supabase/supabase-js";
import StudentRegisterForm from "@/components/StudentRegisterForm";

async function registerUser(formData: FormData) {
  "use server";

  const name = formData.get("name") as string;
  const gradeInput = formData.get("class") as string; 
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const address = formData.get("address") as string;
  const password = formData.get("password") as string;
  const file = formData.get("profilePhoto") as File; 

  if (!name || !email || !phone || !password) return;

  // 1. Daftarkan akun ke Supabase Auth agar memicu pengiriman email verifikasi
  const supabase = await createClient();
  const { error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
      },
    },
  });

  if (authError) {
    console.error("GAGAL SUPABASE AUTH SIGNUP:", authError.message);
    return redirect(`/register?error=${encodeURIComponent(authError.message)}`);
  }

  let imageUrl = null;

  // 2. Upload foto profil siswa ke Supabase Storage (Bypass EROFS Vercel)
  if (file && typeof file !== "string" && file.size > 0) {
    try {
      const supabaseAdmin = createSupabaseAdmin(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
      );

      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      const extension = file.name ? file.name.split(".").pop() : "jpg";
      const fileName = `user-${uniqueSuffix}.${extension}`;

      const { error: uploadError } = await supabaseAdmin.storage
        .from("bukti-transfer") // Menggunakan bucket yang sama atau buat bucket khusus 'avatars'
        .upload(fileName, buffer, {
          contentType: file.type || "image/jpeg",
          cacheControl: "3600",
          upsert: false,
        });

      if (!uploadError) {
        const { data: publicUrlData } = supabaseAdmin.storage
          .from("bukti-transfer")
          .getPublicUrl(fileName);

        imageUrl = publicUrlData.publicUrl;
      }
    } catch (error) {
      console.error("Gagal mengunggah foto profil siswa ke Supabase:", error);
    }
  }

  try {
    // 3. Simpan data user ke database Prisma beserta profil siswa
    await prisma.user.create({
      data: {
        name,
        email,
        phone,
        address,      
        password_hash: password, 
        role: "STUDENT", 
        image_url: imageUrl,
        
        profiles: {
          create: {
            name: name,
            level: "Umum",
            grade: gradeInput || "Belum diisi", 
          },
        },
      },
    });

  } catch (error) {
    console.error("GAGAL MENYIMPAN USER KE DATABASE PRISMA:", error);
    return redirect("/register?error=already_exists");
  }

  // 4. Arahkan ke halaman login dengan parameter pemberitahuan cek email
  redirect("/login?message=check_email_verification");
}

export default async function UserRegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const errorParam = resolvedSearchParams?.error;

  return (
    <StudentRegisterForm
      registerAction={registerUser}
      errorParam={errorParam}
    />
  );
}