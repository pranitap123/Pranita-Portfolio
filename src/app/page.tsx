import { getFeaturedProjects } from "@features/projects/projects.service"

export default async function HomePage() {
  const projects = await getFeaturedProjects()

  return (
    <main className="min-h-screen bg-[#020617] text-white p-20">
      <header className="mb-12">
        <h1 className="text-5xl font-bold tracking-tight">Engineering Lab</h1>
        <p className="text-slate-400 mt-4 text-lg">System Architectures & Full-Stack Implementations</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all">
            <h2 className="text-2xl font-bold mb-2">{project.title}</h2>
            <p className="text-slate-400 mb-6">{project.description}</p>
            <div className="flex gap-2">
              {project.technologies.map(tech => (
                <span key={tech.id} className="text-[10px] uppercase tracking-widest px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full">
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}