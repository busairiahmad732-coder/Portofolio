import { skills } from "../data/Skills"
import { StaggerContainer, StaggerItem } from "../Stagger";

function Skill() {
    return (
        <main id="keahlian" className="bg-white px-6 py-24">
            <div className="mx-auto max-w-7xl">
                <div className="mx-auto max-w-2xl">
                    <p className="mb-3 font-semibold uppercase tracking-widest text-green-700">
                        Keahlian
                    </p>

                    <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                        Teknologi yang saya pelajari.
                    </h2>

                    <p className="mt-4 leading-7 text-gray-600">
                        Beberapa teknologi yang saya gunakan untuk
                        membangun dan mengembangkan website.
                    </p>
                </div>

                {/* membuat array untuk data skill */}
                <StaggerContainer>
                    <div className="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {skills.map((skill, index) => (
                        <StaggerItem
                            key={skill.nama}
                            className="rounded-2xl border border-gray-200 bg-white p-6 transition duration-500 hover:-translate-y-2 hover:border-green-300 hover:shadow-lg hover:shadow-green-300"
                        >
                            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-lg font-bold text-green-800">
                                0{index + 1}
                            </div>
                            <h2 className="text-lg font-bold text-gray-900">
                                {skill.nama}
                            </h2>
                            <p className="mt-3 text-sm leading-6 text-gray-600">
                                {skill.deskripsi}
                            </p>
                            <p className="mt-5 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-gray-600">
                                {skill.level}
                            </p>
                        </StaggerItem>
                    ))}
                </div>
                </StaggerContainer>
            </div>
        </main>
    )
}

export default Skill