import { NextResponse } from "next/server";

/**
 * Uploads saree images directly to Supabase Storage ("saree-images" public bucket)
 * when configured, keeping the database fast and lightweight.
 */
export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    try {
      const ext = file.name.split(".").pop() || "jpg";
      const fileName = `saree-${Date.now()}-${Math.floor(Math.random() * 1000)}.${ext}`;
      const arrayBuffer = await file.arrayBuffer();

      const headers: Record<string, string> = {
        apikey: supabaseKey,
        "Content-Type": file.type || "image/jpeg",
      };
      if (!supabaseKey.startsWith("sb_")) {
        headers.Authorization = `Bearer ${supabaseKey}`;
      }

      const uploadRes = await fetch(
        `${supabaseUrl}/storage/v1/object/saree-images/${fileName}`,
        {
          method: "POST",
          headers,
          body: arrayBuffer,
        }
      );

      if (uploadRes.ok) {
        return NextResponse.json({
          mode: "supabase-storage",
          url: `${supabaseUrl}/storage/v1/object/public/saree-images/${fileName}`,
        });
      }
    } catch {
      // Fall back to base64 if bucket is not created yet
    }
  }

  // Fallback for local dev / before Supabase Storage bucket is created
  const bytes = Buffer.from(await file.arrayBuffer()).toString("base64");
  const dataUrl = `data:${file.type || "image/jpeg"};base64,${bytes}`;
  return NextResponse.json({ mode: "inline-fallback", url: dataUrl });
}
