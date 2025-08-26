'use client'

import { useState } from 'react'
import { Github, Linkedin, Mail, ExternalLink, Copy, Check } from 'lucide-react'

const Contact = () => {
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleEmailCopy = () => {
    navigator.clipboard.writeText('jeetesh.abrol@example.com')
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com/Jeetesh1512',
      username: '@Jeetesh1512',
      description: 'Check out my code and projects',
      color: 'from-gray-600 to-gray-800'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://www.linkedin.com/in/jeetesh-abrol-135693193/',
      username: 'Jeetesh Abrol',
      description: 'Let\'s connect professionally',
      color: 'from-blue-600 to-blue-800'
    }
  ]

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-purple-900/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
              Let's Connect
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Always excited to discuss new opportunities, collaborate on interesting projects, or chat about the latest in tech
          </p>
        </div>

        {/* Social Links Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {socialLinks.map((link) => {
            const IconComponent = link.icon
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700"
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  style={{ backgroundImage: `linear-gradient(135deg, ${link.color.split(' ')[1]} 0%, ${link.color.split(' ')[3]} 100%)` }} />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${link.color} text-white`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {link.name}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 mb-3">
                    {link.description}
                  </p>

                  <p className="text-sm font-medium bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {link.username}
                  </p>
                </div>
              </a>
            )
          })}
        </div>

        {/* Email Section */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-6">
              <Mail className="w-8 h-8 text-white" />
            </div>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Send me an email
            </h3>

            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Drop me a line directly at my email address
            </p>

            <div className="flex items-center justify-center gap-4 bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
              <span className="text-lg font-medium text-gray-900 dark:text-white">
                abroljeetesh1512@gmail.com
              </span>

              <button
                onClick={handleEmailCopy}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-10 blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-10 blur-3xl"></div>
        </div>
      </div>
    </section>
  )
}

export default Contact