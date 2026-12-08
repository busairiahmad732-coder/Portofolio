function ProjectCard({ project, onDetail }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-500 hover:-translate-y-100 hover:shadow-lg hover:border-green-500 hover:shadow-green-500">
      <div
        className={"flex h-52 items-center justify-center"}
      >
        <img 
        src={project.gambar} 
        alt={project.nama} 
        className="h-full w-full object-cover"
        />
      </div>

      <div className="p-6">
        <div className="mb-3 flex flex-wrap gap-2">
          {project.teknologi.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-800"
            >
              {tech}
            </span>
          ))}
        </div>

        <h3 className="text-xl font-bold text-gray-900">
          {project.nama}
        </h3>

        <p className="mt-3 text-sm leading-6 text-gray-600">
          {project.deskripsi}
        </p>

        <button
          onClick={() => onDetail(project)}
          className="mt-5 font-semibold text-green-800 transition hover:text-green-600"
        >
          Lihat Detail →
        </button>
      </div>
    </article>
  );
}

export default ProjectCard;