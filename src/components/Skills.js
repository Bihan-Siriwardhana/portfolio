import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'C', icon: '⚡' },
        { name: 'Java', icon: '☕' },
        { name: 'Python', icon: '🐍' },
        { name: 'JavaScript', icon: '🟨' }
      ],
      color: 'blue'
    },
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React.js', icon: '⚛️' },
        { name: 'HTML5', icon: '🌐' },
        { name: 'CSS3', icon: '🎨' },
        { name: 'Tailwind CSS', icon: '💨' }
      ],
      color: 'purple'
    },
    {
      title: 'Backend & APIs',
      skills: [
        { name: 'Node.js', icon: '🟢' },
        { name: 'Express.js', icon: '🚀' },
        { name: 'Spring Boot', icon: '🍃' },
        { name: 'NestJS', icon: '🏠' }
      ],
      color: 'green'
    },
    {
      title: 'Database Systems',
      skills: [
        { name: 'MySQL', icon: '🐬' },
        { name: 'MongoDB', icon: '🍃' },
        { name: 'PostgreSQL', icon: '🐘' }
      ],
      color: 'orange'
    },
    {
      title: 'Cloud & DevOps',
      skills: [
        { name: 'AWS', icon: '☁️' },
        { name: 'Firebase', icon: '🔥' },
        { name: 'Docker', icon: '🐳' },
        { name: 'Git', icon: '📝' }
      ],
      color: 'indigo'
    },
    {
      title: 'IoT & Hardware',
      skills: [
        { name: 'Arduino', icon: '🔌' },
        { name: 'ESP32', icon: '📡' }
      ],
      color: 'yellow'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'from-blue-500 to-cyan-400',
      purple: 'from-purple-500 to-pink-400',
      green: 'from-green-500 to-emerald-400',
      orange: 'from-orange-500 to-red-400',
      indigo: 'from-indigo-500 to-blue-400',
      yellow: 'from-yellow-500 to-orange-400'
    };
    return colors[color];
  };

  return (
    <section id="skills" className="section-padding relative overflow-hidden bg-white dark:bg-gray-900">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-pink-400/5 to-blue-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wider">
              💼 Expertise
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-gray-900 dark:text-white">My</span>{' '}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Full-stack expertise with modern technologies and frameworks
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className="group bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-2"
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
                <div className={`w-3 h-8 bg-gradient-to-b ${getColorClasses(category.color)} rounded-full`}></div>
                {category.title}
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50/50 dark:bg-gray-700/30 hover:bg-gray-100/70 dark:hover:bg-gray-600/40 transition-all duration-300">
                    <span className="text-2xl">{skill.icon}</span>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 gap-8 mt-16">
          <div className="text-center group">
            <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
              15+
            </div>
            <div className="text-gray-600 dark:text-gray-400 font-medium">Technologies</div>
          </div>
          <div className="text-center group">
            <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
              8+
            </div>
            <div className="text-gray-600 dark:text-gray-400 font-medium">Projects</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;