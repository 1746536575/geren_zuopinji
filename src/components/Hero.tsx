import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative pt-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* 左侧文本 */}
          <motion.div 
            className="md:w-1/2 mb-10 md:mb-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              你好，我是 <span className="text-gradient">开发者</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-6">
              专注于前端开发和全栈解决方案
            </p>
            <p className="text-gray-300 mb-8 max-w-lg">
              我是一名热爱编程的开发者，致力于创建美观、高效的 web 应用。
              擅长 React、TypeScript 和现代前端技术栈。
            </p>
            <div className="flex space-x-4">
              <a 
                href="#projects" 
                className="px-6 py-3 bg-gradient rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
              >
                查看项目
              </a>
              <a 
                href="#contact" 
                className="px-6 py-3 border border-gray-700 rounded-lg text-white font-medium hover:border-gray-500 transition-colors"
              >
                联系我
              </a>
            </div>
          </motion.div>

          {/* 右侧头像 */}
          <motion.div 
            className="md:w-1/2 flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient rounded-full blur-xl opacity-30"></div>
              <div className="absolute inset-2 bg-background rounded-full overflow-hidden border-2 border-gray-800">
                <img 
                  src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20developer%20avatar%20minimal%20style&image_size=square" 
                  alt="头像" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;