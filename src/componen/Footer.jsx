function Footer() {
    return (
        <footer className="bg-green-950 px-6 py-8 text-white">
            <div className="mx-auto flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                    <p className="mt-2 text-sm text-gray-400">
                        Front-End Developer | Ahmad Busairi
                    </p>
                </div>

                <p className="text-sm text-gray-400">
                    © {new Date().getFullYear()} Ahmad Busairi. Hak cipta dilindungi.
                </p>

                <a
                    href="#beranda"
                    className="text-sm font-medium text-green-300 transition hover:text-white"
                >
                    Kembali ke atas ↑
                </a>
            </div>
        </footer>
    )
}

export default Footer