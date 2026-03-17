import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 py-8 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* 版权信息 */}
          <div className="mb-4 md:mb-0">
            <p className="text-gray-400">© {currentYear} 个人作品集. 保留所有权利.</p>
          </div>

          {/* 导航链接 */}
          <div className="flex space-x-6">
            <a href="#hero" className="text-gray-400 hover:text-white transition-colors">首页</a>
            <a href="#about" className="text-gray-400 hover:text-white transition-colors">关于我</a>
            <a href="#projects" className="text-gray-400 hover:text-white transition-colors">项目</a>
            <a href="#contact" className="text-gray-400 hover:text-white transition-colors">联系我</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;