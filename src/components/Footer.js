'use client'

import { useState } from 'react'
import { Github, Code, Trophy, ExternalLink } from 'lucide-react'

const Footer = () => {

  const codingPlatforms = [
    {
      name: 'LeetCode',
      icon: Code,
      url: 'https://leetcode.com/u/_jeetesh',
      username: '@_jeetesh',
      description: 'Algorithmic problem solving and interview prep',
      stats: '650+ Problems Solved',
      color: 'from-orange-500 to-orange-700',
      bgGradient: 'from-gray-50 to-gray-100 dark:from-gray-800/50 dark:to-gray-700/50'
    },
    {
      name: 'Codeforces',
      icon: Trophy,
      url: 'https://codeforces.com/profile/jeet_15',
      username: 'jeet_15',
      description: 'Competitive programming and contests',
      color: 'from-red-500 to-red-700',
      bgGradient: 'from-gray-50 to-gray-100 dark:from-gray-800/50 dark:to-gray-700/50'
    },
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com/Jeetesh1512',
      username: '@Jeetesh1512',
      description: 'Open source contributions and projects',
      color: 'from-gray-600 to-gray-800',
      bgGradient: 'from-gray-50 to-gray-100 dark:from-gray-800/50 dark:to-gray-700/50'
    }
  ]

  return (
    <>
      {/* Footer with Coding Profiles */}
      < footer className="py-8 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900" >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Coding Profiles - Subtle */}
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-4">
              {codingPlatforms.map((platform) => {
                const IconComponent = platform.icon
                return (
                  <div className='flex flex-col'>
                    <a
                      key={platform.name}
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
                      title={`${platform.name} - ${platform.username}`}
                    >
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${platform.color} text-white opacity-70 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center`}>
                        <IconComponent className="w-5 h-5 shrink-0" />
                      </div>
                    </a>
                    <p>{platform.name}</p>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400">
              Designed and developed by Jeetesh Abrol — striving to build tech that matters.
            </p>
          </div>
        </div>
      </footer >
    </>
  )
}

export default Footer