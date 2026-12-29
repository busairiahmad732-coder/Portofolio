import { useState } from "react";
import { Project } from "../data/project";
import ProjectCard from "./ProjectCard";
import { StaggerContainer, StaggerItem } from "../Stagger";

function Projects() {
  const [filter, setFilter] = useState("Semua");
  const [projectAktif, setProjectAktif] = useState(null);

  const kategori = ["Semua", "Website", "Aplikasi"];

  const hasilFilter = Project.filter((project) =>
    filter === "Semua" || project.kategori === filter,
  );

  return (
    <section id="proyek" className="bg-gray-50 scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 font-semibold uppercase tracking-widest text-green-700">
              Portofolio
            </p>

            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Proyek yang saya kerjakan.
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-gray-600">
              Beberapa proyek yang saya buat sebagai sarana
              belajar dan mengembangkan kemampuan.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {kategori.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${filter === item
                  ? "bg-green-800 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-green-100"
                  }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <StaggerContainer amount={0.05}>
          <div className="mb-10 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {hasilFilter.map((project) => (
              <StaggerItem key={project.nama}>
                <ProjectCard
                  project={project}
                  onDetail={setProjectAktif}
                />
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>

        <StaggerContainer amount={0.05}>
          <StaggerItem>
            <div className="rounded-3xl bg-green-900 p-8 text-white sm:p-12">
              <p className="text-sm font-semibold uppercase tracking-widest text-green-300">
                Proyek Unggulan
              </p>

              <h3 className="mt-3 text-3xl font-bold">
                {Project[2].nama}
              </h3>

              <p className="mt-4 max-w-2xl leading-7 text-green-100">
                {Project[2].deskripsi}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={Project[2].demo}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-white px-5 py-3 font-semibold text-green-900 transition hover:bg-green-100"
                >
                  Lihat Website ↗
                </a>

                <a
                  href={Project[2].github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-green-300 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
                >
                  Source Code ↗
                </a>

                <button
                  onClick={() => setProjectAktif(Project[2])}
                  className="rounded-lg border border-green-300 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
                >
                  Detail Proyek
                </button>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>

        {/* pop up */}
        {projectAktif && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4"
            onClick={() => setProjectAktif(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="judul-detail"
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-green-700">
                    DETAIL PROYEK
                  </p>

                  <h3
                    id="judul-detail"
                    className="mt-2 text-2xl font-bold text-gray-900"
                  >
                    {projectAktif.nama}
                  </h3>
                </div>

                <button
                  onClick={() => setProjectAktif(null)}
                  aria-label="Tutup detail proyek"
                  className="text-2xl text-gray-500 hover:text-gray-900"
                >
                  ×
                </button>
              </div>

              <p className="mt-5 leading-7 text-gray-600">
                {projectAktif.deskripsi}
              </p>

              <h4 className="mt-6 font-bold text-gray-900">
                Fitur Proyek
              </h4>

              <ul className="mt-3 space-y-2">
                {projectAktif.fitur.map((fitur) => (
                  <li
                    key={fitur}
                    className="flex gap-3 text-gray-600"
                  >
                    <span className="text-green-700">✓</span>
                    {fitur}
                  </li>
                ))}
              </ul>

              <h4 className="mt-6 font-bold text-gray-900">
                Teknologi
              </h4>

              <div className="mt-3 flex flex-wrap gap-2">
                {projectAktif.teknologi.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-green-50 px-3 py-1 text-sm text-green-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-3">
                <h4 className="mt-6 font-bold text-gray-900">
                  Repository GitHub
                </h4>
                <a
                  href={projectAktif.github}
                  target="_blank"
                  rel="noreferrer"

                >
                  <span className="bg-green-300 px-3 py-1 text-sm font-semibold rounded-lg border border-green-900 hover:bg-green-700 hover:text-white hover:ring-2 hover:ring-green-700 hover:border-white">
                    Source Code ↗
                  </span>
                </a>
                <a
                  href={projectAktif.demo || undefined}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => {
                    if (!projectAktif.demo) e.preventDefault();
                  }}
                  className={`w-fit ${projectAktif.demo
                    ? "cursor-pointer"
                    : "cursor-not-allowed pointer-events-none opacity-50"
                    }`}
                >
                  <span className="inline-block rounded-lg border border-green-900 bg-green-300 px-3 py-1 text-sm font-semibold hover:bg-green-700 hover:text-white">
                    Kunjungi website →
                  </span>
                </a>
              </div>

              <button
                onClick={() => setProjectAktif(null)}
                className="mt-8 rounded-lg bg-green-800 px-5 py-3 font-semibold text-white hover:bg-green-900"
              >
                Tutup Detail
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;