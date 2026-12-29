import { useState } from "react";

function Navbar() {
    const [menuBuka, setMenuBuka] = useState(false);

    const menu = [
        ["Beranda", "#beranda"],
        ["Tentang", "#tentang"],
        ["Keahlian", "#keahlian"],
        ["Proyek", "#proyek"],
        ["Pengalaman", "#pengalaman"],
        ["Kontak", "#kontak"],
    ];

    return (
        <nav className="fixed top-0 left-0 z-50 w-full max-w-full overflow-x-clip border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur-md">

            <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">

                {/* LOGO */}
                <a
                    href="#beranda"
                    onClick={() => setMenuBuka(false)}
                    className="flex shrink-0 items-center gap-2 sm:gap-3"
                >
                    <img
                        src="ab.png"
                        alt="Logo Ahmad Busairi"
                        className="h-10 w-10 object-contain sm:h-12 sm:w-12 rounded-xl"
                    />

                    <div className="hidden sm:block">
                        <h2 className="text-lg font-bold text-green-900 transition hover:text-green-700 sm:text-xl">
                            Ahmad Busairi
                        </h2>
                        <p className="text-sm text-green-700">
                            Portofolio
                        </p>
                    </div>
                </a>

                {/* MENU DESKTOP */}
                <div className="hidden items-center gap-4 lg:flex xl:gap-6">
                    {menu.map(([nama, link]) => (
                        <a
                            key={link}
                            href={link}
                            className="whitespace-nowrap text-sm font-medium text-gray-600 transition hover:text-green-700"
                        >
                            {nama}
                        </a>
                    ))}
                </div>

                {/* TOMBOL MENU MOBILE */}
                <button
                    type="button"
                    onClick={() => setMenuBuka(!menuBuka)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-2xl text-green-900 transition hover:bg-green-50 lg:hidden"
                    aria-label={menuBuka ? "Tutup menu navigasi" : "Buka menu navigasi"}
                    aria-expanded={menuBuka}
                    aria-controls="mobile-menu"
                >
                    {menuBuka ? "✕" : "☰"}
                </button>
            </div>

            {/* MENU MOBILE */}
            <div
                id="mobile-menu"
                className={`overflow-hidden border-t border-gray-200 bg-white transition-all duration-300 ease-in-out lg:hidden ${menuBuka
                        ? "max-h-96 opacity-100"
                        : "max-h-0 border-transparent opacity-0"
                    }`}
            >
                <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6">
                    {menu.map(([nama, link]) => (
                        <a
                            key={link}
                            href={link}
                            onClick={() => setMenuBuka(false)}
                            className="rounded-lg px-4 py-3 text-sm font-medium text-gray-600 transition duration-200 hover:bg-green-50 hover:text-green-700"
                        >
                            {nama}
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;