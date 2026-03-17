export interface Project {
  id: number;
  name: string;
  description: string;
  image: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    name: "个人作品集网站",
    description: "使用 React + TypeScript + Tailwind CSS 开发的个人作品集展示网站，深色主题，响应式设计。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=personal%20portfolio%20website%20dark%20theme&image_size=landscape_16_9",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com",
    demoUrl: "#"
  },
  {
    id: 2,
    name: "电商网站",
    description: "基于 React 和 Node.js 开发的电商平台，支持商品浏览、购物车、支付等功能。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=e-commerce%20website%20dark%20theme&image_size=landscape_16_9",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com",
    demoUrl: "#"
  },
  {
    id: 3,
    name: "任务管理系统",
    description: "现代化的任务管理应用，支持任务创建、编辑、状态管理和团队协作。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=task%20management%20system%20dark%20theme&image_size=landscape_16_9",
    techStack: ["React", "TypeScript", "Firebase", "Tailwind CSS"],
    githubUrl: "https://github.com",
    demoUrl: "#"
  }
]