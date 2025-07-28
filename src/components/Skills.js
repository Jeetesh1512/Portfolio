import { Code, Database, Server, Globe, Smartphone, Cloud, GitBranch, Palette } from 'lucide-react'

const Skills = () => {
  const skills = [
    { name: "React", icon: <Code className="w-6 h-6" /> },
    { name: "Next.js", icon: <Globe className="w-6 h-6" /> },
    { name: "Node.js", icon: <Server className="w-6 h-6" /> },
    { name: "PostgreSQL", icon: <Database className="w-6 h-6" /> },
    { name: "TypeScript", icon: <Code className="w-6 h-6" /> },
    { name: "Docker", icon: <Cloud className="w-6 h-6" /> },
    { name: "Git", icon: <GitBranch className="w-6 h-6" /> },
    { name: "Tailwind CSS", icon: <Palette className="w-6 h-6" /> }
  ]

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Skills & Technologies
          </span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-6 rounded-xl bg-white dark:bg-gray-700 shadow-lg hover:shadow-xl dark:shadow-gray-800/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="text-blue-600 dark:text-blue-400 mb-3">
                {skill.icon}
              </div>
              <span className="font-medium text-center">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills