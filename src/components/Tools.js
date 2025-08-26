'use client'

import {
  Code, Database, Server, Globe, Cloud, GitBranch, Palette,
  Terminal, Monitor, Layers, FileCode, Cpu, Package,
  Settings, Wrench, Boxes, Zap, Shield
} from 'lucide-react'

export default function Tools() {
  const skills = [
    { name: "React", icon: <Code className="w-8 h-8" />, color: "from-blue-600 to-indigo-600" },
    { name: "Next.js", icon: <Globe className="w-8 h-8" />, color: "from-gray-700 to-gray-900" },
    { name: "Node.js", icon: <Server className="w-8 h-8" />, color: "from-green-600 to-emerald-700" },
    { name: "Express.js", icon: <Wrench className="w-8 h-8" />, color: "from-zinc-700 to-zinc-900" },
    { name: "JavaScript", icon: <FileCode className="w-8 h-8" />, color: "from-yellow-400 to-yellow-600" },
    { name: "PostgreSQL", icon: <Database className="w-8 h-8" />, color: "from-sky-700 to-blue-900" },
    { name: "MongoDB", icon: <Layers className="w-8 h-8" />, color: "from-green-700 to-emerald-900" },
    { name: "Redis", icon: <Zap className="w-8 h-8" />, color: "from-red-600 to-red-800" },
    { name: "Docker", icon: <Cloud className="w-8 h-8" />, color: "from-sky-500 to-blue-700" },
    { name: "Git", icon: <GitBranch className="w-8 h-8" />, color: "from-orange-600 to-orange-800" },
    { name: "Tailwind CSS", icon: <Palette className="w-8 h-8" />, color: "from-teal-400 to-cyan-600" },
    { name: "CSS3", icon: <Settings className="w-8 h-8" />, color: "from-blue-500 to-blue-700" },
    { name: "HTML5", icon: <Monitor className="w-8 h-8" />, color: "from-orange-400 to-orange-600" },
    { name: "C", icon: <Cpu className="w-8 h-8" />, color: "from-slate-700 to-slate-900" },
    { name: "C++", icon: <Package className="w-8 h-8" />, color: "from-indigo-600 to-indigo-800" },
    { name: "Linux", icon: <Terminal className="w-8 h-8" />, color: "from-gray-700 to-gray-900" },
    { name: "Qt", icon: <Boxes className="w-8 h-8" />, color: "from-lime-600 to-green-800" },
    { name: "Redux", icon: <Shield className="w-8 h-8" />, color: "from-purple-600 to-purple-800" },
    { name: "Postman", icon: <Globe className="w-8 h-8" />, color: "from-orange-500 to-orange-700" },
    { name: "Supabase", icon: <Database className="w-8 h-8" />, color: "from-emerald-600 to-emerald-800" }
  ]

  const duplicatedSkills = [...skills, ...skills]

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-6xl font-bold mb-4 text-gray-900 dark:text-white transition-colors duration-300">
            <span className="bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-200 dark:to-gray-400 bg-clip-text text-transparent">
              Tech Stack
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg transition-colors duration-300">
            Technologies in my development arsenal
          </p>
        </div>

        {/* Floating particles background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-gray-400 dark:bg-gray-500 rounded-full opacity-30 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        {/* Main scrolling container */}
        <div className="relative">
          {/* Top row - scrolling right */}
          <div className="flex animate-scroll-right mb-8">
            {duplicatedSkills.map((skill, index) => (
              <div key={`top-${index}`} className="flex-shrink-0 mx-4 group cursor-pointer">
                <div className="relative p-6 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-gray-900/50 min-w-[120px] flex flex-col items-center">
                  <div className={`p-4 rounded-lg bg-gradient-to-br ${skill.color} shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-110 mb-3 border border-gray-300 dark:border-gray-600 flex items-center justify-center`}>
                    {skill.icon}
                  </div>
                  <span className="text-gray-800 dark:text-gray-200 font-medium text-sm text-center group-hover:text-black dark:group-hover:text-white transition-colors">
                    {skill.name}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom row - scrolling left */}
          <div className="flex animate-scroll-left">
            {duplicatedSkills.slice().reverse().map((skill, index) => (
              <div key={`bottom-${index}`} className="flex-shrink-0 mx-4 group cursor-pointer">
                <div className="relative p-6 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-gray-900/50 min-w-[120px] flex flex-col items-center">
                  <div className={`p-4 rounded-lg bg-gradient-to-br ${skill.color} shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-110 mb-3 border border-gray-300 dark:border-gray-600 flex items-center justify-center`}>
                    {skill.icon}
                  </div>
                  <span className="text-gray-800 dark:text-gray-200 font-medium text-sm text-center group-hover:text-black dark:group-hover:text-white transition-colors">
                    {skill.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-white dark:from-gray-900 to-transparent pointer-events-none z-10" />
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-white dark:from-gray-900 to-transparent pointer-events-none z-10" />
      </div>

      {/* Keyframes and custom color */}
      <style jsx>{`
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }

        @keyframes scroll-left {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }

        .animate-scroll-right {
          animation: scroll-right 40s linear infinite;
        }

        .animate-scroll-left {
          animation: scroll-left 40s linear infinite;
        }
      `}</style>
    </section>
  )
}
