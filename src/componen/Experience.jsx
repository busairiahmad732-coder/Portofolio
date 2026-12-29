import { experience } from "../data/experience";
import { StaggerContainer, StaggerItem } from "../Stagger";

function Experience() {
    return (
        <section
            id="pengalaman"
            className="scroll-mt-20 px-6 py-24"
        >
            <div className="mx-auto max-w-7xl">
                <StaggerContainer>
                    <div className="mb-12 max-w-2xl">
                        <StaggerItem direction="left">
                            <p className="mb-3 font-semibold uppercase tracking-widest text-green-700">
                                Perjalanan
                            </p>
                        </StaggerItem>

                        <StaggerItem direction="left">
                            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                                Pendidikan dan pengalaman.
                            </h2>
                        </StaggerItem>

                        <StaggerItem direction="left">
                            <p className="mt-4 leading-7 text-gray-600">
                                Perjalanan saya dalam mempelajari pengembangan
                                perangkat lunak dan membangun website.
                            </p>
                        </StaggerItem>
                    </div>
                </StaggerContainer>

                <StaggerContainer delayChildren={0.2}>
                    <div className="relative ml-2 border-l-2 border-green-200 pl-8">
                        {experience.map((item) => (
                            <StaggerItem key={item.judul} direction="left">
                                <div className="relative mb-10 last:mb-0">
                                    <div
                                        className={`absolute -left-[42px] top-0 h-5 w-5 rounded-full border-4 border-green-700 ${item.status === "active"
                                                ? "bg-green-500"
                                                : "bg-white"
                                            }`}
                                    />

                                    <p className="text-sm font-semibold text-green-700">
                                        {item.tahun}
                                    </p>

                                    <h3 className="mt-2 text-xl font-bold text-gray-900">
                                        {item.judul}
                                    </h3>

                                    <p className="mt-1 font-medium text-gray-500">
                                        {item.tempat}
                                    </p>

                                    <p className="mt-3 max-w-2xl leading-7 text-gray-600">
                                        {item.deskripsi}
                                    </p>
                                </div>
                            </StaggerItem>
                        ))}
                    </div>
                </StaggerContainer>
            </div>
        </section>
    );
}

export default Experience;