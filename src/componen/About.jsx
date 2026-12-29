import { StaggerContainer, StaggerItem } from "../Stagger";

function About() {
    return (
        <section id="tentang" className="scroll-mt-20 px-6 py-24 bg-gray-50">
            <div className="mx-auto  grid max-w-7xl gap-12 md:grid-cols-2">

                {/* BAGIAN KIRI */}
                <StaggerContainer>
                    <div>
                        <StaggerItem direction="left">
                            <p className="mb-3 font-semibold uppercase tracking-widest text-green-700">
                                Tentang Saya
                            </p>
                        </StaggerItem>

                        <StaggerItem direction="left">
                            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                                Mengenal lebih dekat perjalanan saya.
                            </h2>
                        </StaggerItem>

                        <div className="mt-6 space-y-4 leading-8 text-gray-600">
                            <StaggerItem direction="left">
                                <p>
                                    Saya Ahmad Busairi, siswa Rekayasa Perangkat Lunak
                                    yang memiliki ketertarikan pada pengembangan
                                    website, khususnya di bidang Front-End Development.
                                </p>
                            </StaggerItem>

                            <StaggerItem direction="left">
                                <p>
                                    Saya senang mempelajari cara membangun antarmuka
                                    yang menarik, mudah digunakan, dan responsif
                                    melalui HTML, CSS, JavaScript, serta React JS.
                                </p>
                            </StaggerItem>

                            <StaggerItem direction="left">
                                <p>
                                    Saat ini saya terus mengembangkan kemampuan melalui
                                    pembelajaran dan praktik pembuatan proyek website.
                                </p>
                            </StaggerItem>
                        </div>
                    </div>
                </StaggerContainer>

                {/* BAGIAN KANAN */}
                <StaggerContainer delayChildren={0.3}>
                    <div className="flex flex-col justify-center gap-5">

                        <StaggerItem direction="right">
                            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-lg hover:shadow-green-500">
                                <p className="text-sm font-medium text-gray-500">
                                    Pendidikan
                                </p>

                                <h3 className="mt-2 text-xl font-bold text-gray-900">
                                    SMK Muhammadiyah 6 Rogojampi
                                </h3>

                                <p className="mt-2 text-gray-600">
                                    Rekayasa Perangkat Lunak (RPL)
                                </p>
                            </div>
                        </StaggerItem>

                        <StaggerItem direction="right">
                            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-lg hover:shadow-green-500">
                                <p className="text-sm font-medium text-gray-500">
                                    Fokus Saat Ini
                                </p>

                                <h3 className="mt-2 text-xl font-bold text-gray-900">
                                    Front-End Development
                                </h3>

                                <p className="mt-2 text-gray-600">
                                    Membangun website modern dengan React JS dan
                                    Tailwind CSS.
                                </p>
                            </div>
                        </StaggerItem>

                    </div>
                </StaggerContainer>

            </div>
        </section>
    );
}

export default About;