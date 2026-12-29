import { StaggerContainer, StaggerItem } from "../Stagger";

function Hero() {
    return (
        <section
            id="beranda"
            className="flex scroll-mt-20 items-center bg-gradient-to-br from-green-50 via-white to-white px-6 pb-16 pt-28"
        >
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-12">

                {/* BAGIAN TEKS */}
                <StaggerContainer>
                    <div>
                        <StaggerItem>
                            <h5 className="text-sm mb-5 inline-block rounded-full bg-green-100 px-5 py-2 font-semibold uppercase text-green-800 md:text-xl">
                                Halo, saya ahmad busairi
                            </h5>
                        </StaggerItem>

                        <StaggerItem>
                            <h1 className="text-2xl font-bold leading-tight text-gray-900 sm:text-5xl md:text-4xl lg:text-6xl">
                                Front-End Developer yang Membangun{" "}
                                <span className="text-green-700">
                                    Pengalaman Membuat Web.
                                </span>
                            </h1>
                        </StaggerItem>

                        <StaggerItem>
                            <p className="mt-6 max-w-xl text-sm text-gray-600 md:text-xl md:leading-8">
                                Saya mengembangkan website yang responsif, fungsional,
                                dan mudah digunakan dengan React JS dan Tailwind CSS.
                            </p>
                        </StaggerItem>

                        <StaggerItem>
                            <div className="mt-8">
                                <a
                                    href="#proyek"
                                    className="inline-block w-full rounded-lg bg-green-700 px-4 py-2 text-center font-semibold text-white transition hover:bg-green-900 md:w-auto"
                                >
                                    Lihat Proyek ↓
                                </a>
                            </div>
                        </StaggerItem>

                        <StaggerItem>
                            <div className="mt-3">
                                <a
                                    href="#kontak"
                                    className="inline-block w-full rounded-lg border border-gray-300 px-4 py-2 text-center font-semibold text-gray-700 transition hover:bg-green-700 hover:text-white md:w-auto"
                                >
                                    Hubungi saya
                                </a>
                            </div>
                        </StaggerItem>

                        {/* BADGE SKILL */}
                        <div className="mt-10 grid grid-cols-2 gap-5 text-center text-sm text-gray-900 lg:grid-cols-4">
                            {["HTML", "CSS", "JavaScript", "React JS"].map((item) => (
                                <StaggerItem key={item}>
                                    <span className="block rounded-full border border-green-900 bg-green-100 px-3 py-1 text-sm font-bold text-green-800">
                                        {item}
                                    </span>
                                </StaggerItem>
                            ))}
                        </div>
                    </div>
                </StaggerContainer>

                {/* BAGIAN FOTO */}
                <StaggerContainer delayChildren={1.8}>
                    <div className="flex justify-center">
                        <div className="relative h-60 w-60 md:h-72 md:w-72">

                            {/* BACKGROUND DAN FOTO MUNCUL BERSAMA */}
                            <StaggerItem className="absolute inset-0 flex items-center justify-center rounded-full bg-green-100">
                                <>
                                    <div className="absolute inset-5 rounded-full border-2 border-dashed border-green-300" />

                                    <div className="flex h-45 w-45 md:w-60 md:h-60 items-center justify-center sm:h-70 sm:w-70">
                                        <img
                                            src="/ari.png"
                                            alt="my foto"
                                            className="h-full w-full rounded-full object-cover"
                                        />
                                    </div>
                                </>
                            </StaggerItem>

                            {/* CARD MUNCUL DARI KIRI */}
                            <StaggerItem
                                direction="left"
                                className="absolute bottom-8 -left-10 rounded-xl bg-white px-5 py-3 shadow-lg"
                            >
                                <>
                                    <p className="text-sm font-bold text-gray-800">
                                        Front-End Developer
                                    </p>

                                    <p className="text-sm md:text-xl text-green-500">
                                        React JS & Tailwind CSS
                                    </p>
                                </>
                            </StaggerItem>

                        </div>
                    </div>
                </StaggerContainer>
            </div>
        </section>
    );
}

export default Hero;