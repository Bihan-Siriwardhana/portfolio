import React from 'react';

const Achievements = () => {
  const achievements = [
    {
      title: 'Top 10 - Code Rush Hackathon 2024',
      description: 'Secured top 10 position among hundreds of participants in a competitive programming hackathon',
      icon: '🏆',
      highlight: 'Top 10'
    },
    {
      title: 'Top 20 - CodeX Hackathon',
      description: 'Achieved top 20 ranking in a prestigious coding competition focusing on innovative solutions',
      icon: '🥇',
      highlight: 'Top 20'
    }
  ];

  return (
    <section id="achievements" className="section-padding">
      <div className="container-max">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Achievements
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.title}
                className="bg-gradient-to-br from-primary-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-lg p-8 border border-primary-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-4xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium mr-3">
                        {achievement.highlight}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      {achievement.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <div className="bg-white dark:bg-gray-900 rounded-lg p-6 border border-gray-200 dark:border-gray-700 inline-block">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Competitive Programming
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Consistently participating in hackathons and coding competitions to sharpen problem-solving skills
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;