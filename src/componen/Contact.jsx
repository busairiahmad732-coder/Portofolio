import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "../schema/ContactSchema";
import emailjs from "@emailjs/browser";
import { Icon } from "@iconify/react";
import { StaggerContainer, StaggerItem } from "../Stagger";

function Contact() {
    const [status, setstatus] = useState("");
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(contactSchema)
    });

    function handleChange() {
        setstatus("");
    };

    async function handleValidasi(data) {
        setstatus("");
        setLoading(true);

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    nama: data.nama,
                    email: data.email,
                    pesan: data.pesan,
                },
                {
                    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
                }
            );
            setstatus("Pesan berhasil di kirim ke email kami.");
            reset();
        } catch {
            setstatus("Pesan gagal dikirim. Silahkan coba lagi.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <section id="kontak" className="scroll-mt-20 bg-gray-50 px-6 py-24">
            <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
                <StaggerContainer>
                    <div>
                        <StaggerItem direction="left">
                            <p className="mb-3 font-semibold uppercase tracking-widest text-green-700">
                                Kontak
                            </p>
                        </StaggerItem>

                        <StaggerItem direction="left">
                            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                                Mari Terhubung.
                            </h2>
                        </StaggerItem>

                        <StaggerItem direction="left">
                            <p className="mt-5 leading-7 text-gray-600">
                                Punya pertanyaan atau ingin berdiskusi mengenai
                                pengembangan website? Silakan kirim pesan melalui
                                form di samping.
                            </p>
                        </StaggerItem>

                        {/* INFORMASI KONTAK */}
                        <div className="mt-5 grid grid-cols-1 items-center justify-center gap-5 md:grid-cols-2">

                            <StaggerItem direction="up">
                                <p className="flex items-center gap-3 font-medium text-gray-700">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-green-800 bg-green-200 font-bold text-black">
                                        FE
                                    </span>
                                    Front-End Developer
                                </p>
                            </StaggerItem>

                            <StaggerItem direction="up">
                                <span className="flex items-center gap-3 font-medium text-gray-700 transition hover:text-green-700">
                                    <Icon
                                        icon="akar-icons:whatsapp-fill"
                                        className="size-10 rounded-lg border border-green-800 bg-green-200 p-1 text-black"
                                    />
                                    +62 821-3262-6129
                                </span>
                            </StaggerItem>

                            <StaggerItem direction="up">
                                <a
                                    href="https://github.com/busairiahmad732-coder"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-3 font-medium text-gray-700 transition hover:text-green-700"
                                >
                                    <Icon
                                        icon="akar-icons:github-fill"
                                        className="size-10 rounded-lg border border-green-800 bg-green-200 p-1 text-black"
                                    />
                                    GitHub
                                </a>
                            </StaggerItem>

                            <StaggerItem direction="up">
                                <a
                                    href="https://www.tiktok.com/@ariiiiiajaaaaa"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-3 font-medium text-gray-700 transition hover:text-green-700"
                                >
                                    <Icon
                                        icon="ant-design:tik-tok-outlined"
                                        className="size-10 rounded-lg border border-green-800 bg-green-200 p-1 text-black"
                                    />
                                    TikTok
                                </a>
                            </StaggerItem>

                            <StaggerItem direction="up">
                                <a
                                    href="https://www.instagram.com/ariiiiiajaaaaa?cnvx=d2NscnpvMjNieTN1"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-3 font-medium text-gray-700 transition hover:text-green-700"
                                >
                                    <Icon
                                        icon="akar-icons:instagram-fill"
                                        className="size-10 rounded-lg border border-green-800 bg-green-200 p-1 text-black"
                                    />
                                    Instagram
                                </a>
                            </StaggerItem>

                        </div>
                    </div>
                </StaggerContainer>

                <StaggerContainer delayChildren={0.3}>
                    <StaggerItem direction="right">
                        <form
                            onSubmit={handleSubmit(handleValidasi)}
                            onChange={handleChange}
                            noValidate
                            className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
                        >
                            <div>
                                <label
                                    htmlFor="nama"
                                    className="mb-2 block text-sm font-semibold text-gray-700"
                                >Nama : </label>
                                <input
                                    id="nama"
                                    {...register("nama")}
                                    placeholder="Masukkan Nama..."
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-green-700 focus:ring-3 focus:ring-green-100"
                                />

                                {errors.nama && <p className="italic text-sm text-red-500">{errors.nama.message}</p>}
                            </div>
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-semibold text-gray-700"
                                >Email : </label>
                                <input
                                    id="email"
                                    type="email"
                                    {...register("email")}
                                    placeholder="Masukkan Email..."
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-green-700 focus:ring-3 focus:ring-green-100"
                                />

                                {errors.email && <p className="italic text-sm text-red-500">{errors.email.message}</p>}
                            </div>
                            <div>
                                <label
                                    htmlFor="pesan"
                                    className="mb-2 block text-sm font-semibold text-gray-700"
                                >
                                    Pesan :
                                </label>
                                <textarea
                                    id="pesan"
                                    rows={5}
                                    {...register("pesan")}
                                    placeholder="Masukkan pesan kamu..."
                                    className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-green-700 focus:ring-3 focus:ring-green-100"
                                />

                                {errors.pesan && <p className="italic text-sm text-red-500">{errors.pesan.message}</p>}
                            </div>

                            {status && (
                                <p
                                    role="status"
                                    className="mb-5 rounded-lg bg-green-50 p-3 text-sm text-green-800"
                                >
                                    {status}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full rounded-lg bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-900 disabled:bg-gray-300 disabled:text-gray-600 disabled:cursor-not-allowed"
                            >
                                {loading ? "Mengirim..." : "Kirim"}
                            </button>
                        </form>
                    </StaggerItem>
                </StaggerContainer>
            </div>
        </section >
    )
}

export default Contact