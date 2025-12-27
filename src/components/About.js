import React from 'react';

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container-max">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                I'm an undergraduate IT student at the University of Moratuwa with a deep passion 
                for software development and cloud technologies. I thrive on building scalable, 
                efficient systems that solve real-world problems.
              </p>
              
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                My expertise spans full-stack development, from crafting intuitive user interfaces 
                to designing robust backend architectures. I'm particularly interested in cloud-native 
                solutions, real-time systems, and automation technologies.
              </p>
              
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                I believe in continuous learning and collaboration, always seeking opportunities 
                to grow and contribute to innovative projects that make a meaningful impact.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4 text-primary-600">Education</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>University of Moratuwa</strong><br />
                  Bachelor of Information Technology<br />
                  <span className="text-sm text-gray-500">Current</span>
                </p>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4 text-primary-600">Focus Areas</h3>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li>• Full-Stack Development</li>
                  <li>• Cloud Technologies</li>
                  <li>• Real-Time Systems</li>
                  <li>• IoT Solutions</li>
                  <li>• System Automation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;