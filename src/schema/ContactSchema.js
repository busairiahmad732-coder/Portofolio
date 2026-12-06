import { z } from "zod";

export const contactSchema = z.object({
    nama: z
        .string()
        .min(1, "Nama Wajib di isi!!!")
        .min(3, "Minimal 3 karakter")
        .regex(/^[A-Z a-z]+$/),
    email: z
        .string()
        .min(1, "Email wajid di isi!!!")
        .email("Masukkan format email yang valid")
    ,
    pesan: z
        .string()
        .min(1, "Berikan pesan kepada saya")
        .min(10, "Minimal 10 karakter")
});