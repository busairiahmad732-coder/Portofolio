import { useState } from "react"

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
        <main>
            <nav className="fixed top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur">
                <div className="mx-auto flex items-center justify-between px-6 py-4">
                    <a
                        href="#beranda"
                        className="flex items-center justify-center gap-3"
                    >
                        <img src="ab.png" alt="logo" className="h-12 w-12" />
                        <div className="hidden md:block">
                            <h2 className="text-xl font-bold w-full text-green-900 hover:text-green-800">
                                Ahmad Busairi
                            </h2>
                            <p className="text-sm text-green-700">
                                Portofolio
                            </p>
                        </div>
                    </a>

                    {/* membuat navigasi yang tampil pada web */}
                    <div className="hidden items-center gap-3 md:flex">
                        {menu.map(([nama, link]) => (
                            <a
                                key={link}
                                href={link}
                                className="text-sm text-medium text-gray-600 transition hover:text-green-600"
                            >
                                {nama}
                            </a>
                        ))}
                    </div>
                    <button
                        onClick={() => setMenuBuka(!menuBuka)}
                        className="text-2xl text-gray-700 md:hidden"
                        aria-label="Buka menu navigasi"
                        aria-expanded={menuBuka}
                    >
                        {menuBuka ? "✖" : "☰"}
                    </button>
                </div>

                {/* list menu navbar pada layar mobile */}
                {menuBuka && (
                    <div className="flex flex-col gap-4 border-t border-gray-200 bg-white px-6 py-5 md:hidden">
                        {menu.map(([nama, link]) => (
                            <a
                                key={link}
                                href={link}
                                onClick={() => setMenuBuka(false)}
                                className="text-sm font-medium text-gray-600 hover:text-gray-700"
                            >
                                {nama}
                            </a>
                        ))}
                    </div>
                )}
            </nav>
        </main>
    );
};

export default Navbar