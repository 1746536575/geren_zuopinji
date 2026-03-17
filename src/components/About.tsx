import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/skills';

const About: React.FC = () => {
  // 按分类分组技能
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">关于我</h2>
          <div className="w-20 h-1 bg-gradient mx-auto"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-10">
          {/* 个人介绍 */}
          <motion.div 
            className="md:w-1/2"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-4 text-gradient">个人简介</h3>
            <p className="text-gray-300 mb-6">
              我是一名拥有多年经验的前端开发者，专注于创建现代化、响应式的 web 应用。
              我热爱学习新技术，不断提升自己的技能水平。
            </p>
            <p className="text-gray-300 mb-6">
              我的技术栈包括 React、TypeScript、Tailwind CSS 等现代前端技术，
              同时也熟悉 Node.js、Express 等后端技术，能够提供全栈解决方案。
            </p>
            <p className="text-gray-300">
              我注重代码质量和用户体验，致力于创建既美观又高效的应用。
              我相信良好的沟通和团队协作是项目成功的关键。
            </p>
          </motion.div>

          {/* 技能栈 */}
          <motion.div 
            className="md:w-1/2"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-6 text-gradient">技能栈</h3>
            
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <div key={category} className="mb-6">
                <h4 className="text-lg font-medium mb-3 text-gray-200">{category}</h4>
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => (
                    <span 
                      key={skill.id} 
                      className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300 hover:bg-gray-700 transition-colors"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;