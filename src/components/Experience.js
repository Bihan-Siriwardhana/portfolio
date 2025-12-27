import React from 'react';

const Experience = () => {
  return (
    <section id="experience" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-max">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Experience
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm p-8 border border-gray-200 dark:border-gray-700">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                  Associate Production
                </h3>
                <p className="text-lg text-primary-600 font-medium">
                  Innodata Lanka (Pvt) Ltd
                </p>
              </div>
              <div className="text-gray-500 dark:text-gray-400 mt-2 md:mt-0">
                <span className="bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full text-sm">
                  05/2022 – 10/2023
                </span>
              </div>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Worked in a structured network environment using Windows-based systems, 
                gaining hands-on experience in data processing with HTML and XML markup 
                languages. Contributed to projects powered by AI and machine learning technologies 
                as part of a global content solutions company, supporting data-driven decision-making 
                across diverse industries.
              </p>
              
              <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-3 mt-1">•</span>
                  <span>HTML/XML document processing and validation in structured environments</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-3 mt-1">•</span>
                  <span>AI-powered workflow integration and machine learning project support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-3 mt-1">•</span>
                  <span>Data-driven decision-making processes across multiple industries</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-3 mt-1">•</span>
                  <span>Windows-based system administration and network environment operations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-3 mt-1">•</span>
                  <span>Global content solutions delivery and quality assurance</span>
                </li>
              </ul>
              
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                  Key Skills Developed:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {['Data Processing', 'HTML/XML', 'AI/ML Integration', 'Quality Assurance', 'Network Systems', 'Content Solutions'].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;