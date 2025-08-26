import { Github, ExternalLink } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: "Community Donation Platform",
      description: "Platform to manage and contribute to community donations with real time chat between the donator and receipent, Google maps based pickup proposals",
      tech: ["React", "Node.js", "Express", "MongoDB", "Express JS", "Google Maps", "Socket IO"],
      github: "https://github.com/Jeetesh1512/community-donation",
      demo: "https://community-donation-frontend.vercel.app"
    },
    {
      title: "PDA UrjaBandhu",
      description: "A Power Distribution Analytics dashboard for tracking, managing, visualizing power hazards and outages and AI assisted power hazards prioritization and OTP verification",
      tech: ["Next.js", "PostgreSQL", "Google Maps API", "PostGIS", "Supabase", "Express JS", "Node Js", "Prisma ORM", "Redux", "Docker"],
      github: "https://github.com/Jeetesh1512/PDA-UrjaBandhu",
      //demo: "https://pda-urjabandhu.vercel.app"
    },
    {
      title: "eCom Vastra Vilas",
      description: "An online clothing store with authentication, admin dashboard, product management and secure checkout.",
      tech: ["React", "MongoDB", "Node JS", "Express JS", "Stripe"],
      github: "https://github.com/Jeetesh1512/eComVastraVilas",
      demo: "https://e-com-vastra-vilas-frontend.vercel.app/"
    },
    {
      title: "Car Racing Game",
      description: "A simple car racing game built in C++ using the QT library",
      tech: ["JavaScript", "HTML5", "Canvas API", "CSS"],
      github: "https://github.com/Jeetesh1512/CarRacingGame",
      demo: "https://github.com/Jeetesh1512/CarRacingGame/releases/tag/v1.0.0"
    }
  ]

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Featured Projects
          </span>
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-lg hover:shadow-xl dark:shadow-gray-800/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <h3 className="text-xl font-bold mb-3">{project.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 rounded-full text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex space-x-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 transition-colors duration-200"
                >
                  <Github className="w-4 h-4" />
                  <span>Code</span>
                </a>

                {project.demo && <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
                >

                  <ExternalLink className="w-4 h-4" />
                  <span>Demo</span>
                </a>
                }
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
