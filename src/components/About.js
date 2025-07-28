const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            About Me
          </span>
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              I'm a passionate full-stack developer with expertise in modern web technologies. I love creating 
              efficient, scalable applications that solve real-world problems and provide exceptional user experiences.
            </p>
            <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              With a strong foundation in React, Next.js, Node.js, and PostgreSQL, I enjoy working on both 
              frontend and backend development. I'm always eager to learn new technologies and stay updated 
              with the latest industry trends.
            </p>
            <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              When I'm not coding, you can find me exploring new frameworks, contributing to open-source projects, 
              or sharing knowledge with the developer community.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="w-80 h-80 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
              <div className="text-6xl">👨‍💻</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About