function Hero() {
    return (
        <section id="beranda" className="flex min-hs-screen scroll-mt-20 items-center bg-gradient-to-br from-green-50 via-white to-white px-6 pb-16 pt-28">
            <div className="mx-auto grid w-full max-w-7xl items-center gap-12 md:gris-cols-2">
                <div>
                    <h5 className="text-xl mb-5 inline-block rounded-full bg-green-100 px-5 py-2 text-sm font-semibold text-green-800 uppercase ">
                        Halo, saya ahmad busairi
                    </h5>

                    <h1 className="text-4xl font-bold leading-tigth text-grey-900 sm:text-5xl lg:text-6xl">
                        Front-End Developer yang membangun{" "}
                        <span className="text-green-700">
                            pengalaman web.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
                        Saya mengembangkan website yang responsif, fungsional,
                        dan mudah digunakan dengan React JS dan Tailwind CSS.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-8">
                        <a
                            href="#proyek"
                            className="rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-900"
                        >
                            Lihat Proyek ↓
                        </a>

                        <a
                            href="#kontak"
                            className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-green-700 hover:text-white"
                        >
                            Hubungi saya
                        </a>
                    </div>

                    <div className="mt-10 flex flex-wrap gap-5 text-sm text-gray-900">
                        <span className="rounded-full bg-green-100 text-sm text-green-800 font-bold border border-green-900 px-3 py-1">HTML</span>
                        <span className="rounded-full bg-green-100 text-sm text-green-800 font-bold border border-green-900  px-3 py-1">CSS</span>
                        <span className="rounded-full bg-green-100 text-sm text-green-800 font-bold border border-green-900  px-3 py-1">JavaScript</span>
                        <span className="rounded-full bg-green-100 text-sm text-green-800 font-bold border border-green-900  px-3 py-1">React JS</span>
                    </div>
                </div>

                <div className="flex justify-center">
                    <div className="relative flex h-72 w-72 items-center justify-center rounded-full bg-green-100 sm:h-96 sm:w-96">
                        <div className="absolute inset-5 rounded-full border-2 border-dashed border-green-300" />

                        <div className="flex h-56 w-56 items-center justify-center sm:h-70 sm:w-70 sm:text-8xl">
                            <img 
                            src="/ari.png" 
                            alt="my foto" 
                            className="rounded-full h-full w-full object-cover"/>
                        </div>

                        <div className="absolute bottom-8 -left-4 rounded-xl bg-white px-5 py-3 shadow-lg">
                            <p className="text-sm font-bold text-gray-800">
                                Front-End Developer
                            </p>

                            <p className="text-xl text-green-500">
                                React JS & Tailwind CSS
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero