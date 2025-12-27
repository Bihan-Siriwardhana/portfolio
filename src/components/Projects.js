import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'RMA Web Application',
      subtitle: 'Second Year Project – with MillenniumIT ESP',
      problem: 'Developed a scalable role-based RMA system to streamline hardware part replacements, featuring real-time tracking and automated approval workflows.',
      features: ['Real-time tracking', 'Automated approval workflows', 'RESTful APIs', 'WebSocket live updates'],
      technologies: ['React', 'Spring Boot', 'MySQL', 'AWS EC2', 'JWT', 'WebSocket'],
      period: '09/2024 – 07/2025',
      github: '#',
      gradient: 'from-blue-500 to-purple-600',
      status: 'In Progress'
    },
    {
      title: 'Hospital Management System',
      subtitle: 'WSO2 Competition Project',
      problem: 'Built a modular hospital management system with a Ballerina backend and React frontend to optimize healthcare operations.',
      features: ['JWT authentication', 'Role-based access control', 'Real-time appointment management', 'AI-powered chatbot'],
      technologies: ['Ballerina', 'React', 'MongoDB', 'WebSockets', 'JWT', 'TailwindCSS'],
      period: '05/2025 – 08/2025',
      github: '#',
      gradient: 'from-green-500 to-teal-600',
      status: 'Upcoming'
    },
    {
      title: 'Real-Time Accident Monitoring Platform',
      subtitle: 'Live Data Tracking & Hospital Integration',
      problem: 'Developed a real-time platform to track accident reports, patient admissions, and fatalities with instant visibility for hospitals and authorities.',
      features: ['WebSocket live updates', 'Scalable data models', 'Hospital integration', 'Real-time tracking'],
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Docker', 'WebSocket', 'Firebase'],
      period: '06/2025 – Present',
      github: '#',
      gradient: 'from-red-500 to-pink-600',
      status: 'Active'
    },
    {
      title: 'Sberry Workforce Management Platform',
      subtitle: 'Client Project',
      problem: 'Built a cloud-based workforce management platform using a NestJS backend and Next.js frontend, supporting role-based access and multi-organization operations.',
      features: ['Microservices architecture', 'Third-party API integration', 'CI/CD deployment', 'Multi-organization support'],
      technologies: ['NestJS', 'Next.js', 'AWS', 'TypeScript', 'REST APIs', 'WebSockets', 'TailwindCSS'],
      period: '09/2025 – Present',
      github: '#',
      gradient: 'from-indigo-500 to-blue-600',
      status: 'Active'
    },
    {
      title: 'IoT Soil Monitoring System',
      subtitle: 'First Year Hardware Project',
      problem: 'Developed a portable ESP32-based IoT device to monitor soil moisture and temperature in real time with GPS-based location tracking.',
      features: ['Real-time monitoring', 'GPS tracking', 'Cloud synchronization', 'Data visualization'],
      technologies: ['ESP32', 'Firebase', 'JavaScript', 'HTML/CSS'],
      period: '08/2023 – 07/2024',
      github: '#',
      gradient: 'from-yellow-500 to-orange-600',
      status: 'Completed'
    },
    {
      title: 'Real-Time Weather Forecasting App',
      subtitle: 'Dynamic Coordinate Calculation & Live API Integration',
      problem: 'Built a Flutter mobile application to retrieve real-time weather data using dynamic geographic coordinates.',
      features: ['Offline caching', 'Dynamic coordinates', 'Material Design 3', 'Error handling'],
      technologies: ['Flutter', 'Dart', 'Open-Meteo API'],
      period: '09/2025 – 11/2025',
      github: '#',
      gradient: 'from-cyan-500 to-blue-500',
      status: 'Upcoming'
    },
    {
      title: 'Course Finder Mobile Application',
      subtitle: 'Cross-Platform Course Browsing & Personalized Student Experience',
      problem: 'Developed a cross-platform mobile application enabling students to browse and manage course information with authentication and personalized preferences.',
      features: ['Redux state management', 'Offline persistence', 'REST API integration', 'Cross-platform'],
      technologies: ['React Native', 'Redux Toolkit', 'Expo SDK'],
      period: '07/2025 – 08/2025',
      github: '#',
      gradient: 'from-purple-500 to-pink-500',
      status: 'Upcoming'
    },
    {
      title: 'Automobile Service Management System',
      subtitle: 'Real-Time Multi-User Platform with Role-Based Access',
      problem: 'Developed a full-stack automobile service management platform with role-based access control, real-time service updates via WebSockets, and an AI-powered chatbot.',
      features: ['Role-based access', 'Real-time updates', 'AI chatbot', 'Multi-user platform'],
      technologies: ['React', 'Node.js', 'PostgreSQL', 'WebSockets', 'AI Chatbot'],
      period: '06/2025 – 10/2025',
      github: '#',
      gradient: 'from-emerald-500 to-green-600',
      status: 'Upcoming'
    }
  ];



  return (
    <section id="projects" className="section-padding relative overflow-hidden bg-gradient-to-br from-gray-50 to-blue-50/30 dark:from-gray-900 dark:to-blue-900/10">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="container-max relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wider">
              🚀 Portfolio
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            Featured <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Showcasing innovative solutions built with modern technologies and real-world impact
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-700 overflow-hidden border border-gray-200/50 dark:border-gray-700/50 hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                      {project.subtitle}
                    </p>
                  </div>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  {project.problem}
                </p>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">
                    Key Features
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {project.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start text-sm text-gray-600 dark:text-gray-400">
                        <span className="text-blue-500 mr-2 mt-0.5">▸</span>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="mb-8">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <a
                  href="https://github.com/Bihan-Siriwardhana?tab=repositories"
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-semibold transition-all duration-200 group-hover:translate-x-1"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  View Project
                  <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;