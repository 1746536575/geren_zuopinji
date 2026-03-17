export interface Skill {
  id: number;
  name: string;
  category: string;
}

export const skills: Skill[] = [
  {
    id: 1,
    name: "React",
    category: "前端框架"
  },
  {
    id: 2,
    name: "TypeScript",
    category: "编程语言"
  },
  {
    id: 3,
    name: "Tailwind CSS",
    category: "样式框架"
  },
  {
    id: 4,
    name: "Node.js",
    category: "后端"
  },
  {
    id: 5,
    name: "Express",
    category: "后端框架"
  },
  {
    id: 6,
    name: "MongoDB",
    category: "数据库"
  },
  {
    id: 7,
    name: "Git",
    category: "版本控制"
  },
  {
    id: 8,
    name: "Framer Motion",
    category: "动画库"
  }
]