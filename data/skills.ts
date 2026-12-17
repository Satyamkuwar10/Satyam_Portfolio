
import { Code2, Database, Layout, Server, Settings, Terminal, Cpu, Globe } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface SkillCategory {
    title: string;
    icon: LucideIcon;
    skills: {
        name: string;
        level: number;
        image: string;
    }[];
}

export const skillsData: SkillCategory[] = [
    {
        title: "Automation testing tools",
        icon: Cpu,
        skills: [
            { name: "Playwright", level: 80, image: "https://images.openai.com/static-rsc-4/iR4jAvog0KyHIbI4cBXhcmCWAj1yaGGOFWCOvr-sYB7RyxP3RI-FWSLNj_e2eY09tkUEyd-_C0wYW7bvxArQifkdrfOJAKT7yjYPgSSyxR5j-1bxtNRMtmoJX9NXpoDuuArPPUE4vY4k_qyhV3lOiu2e75oRB_IS5XB2g7nRy2Hp3g87XBC_5BTwGSeX083h?purpose=fullsize" },
            { name: "Selenium", level: 85, image: "https://images.openai.com/static-rsc-4/1IUjWoaxEzbGpYkY7K5mB7LiAv5T5wHfgoS2OKwWxf6BDhdS4ugi6FXSoZ6QVMs1VL_0IAn9BSwH6f1pK7K1eShWmo6TL32coeDcWxT3K7gD5niRCh4bMVJhP0wp8Nri5LluYgHZMzRragw32lCVZf0NUcUnJN50_x6IU70M7Eg6TOKCt_p56rA2UtAB-V1I?purpose=fullsize" },
            { name: "Pytest", level: 90, image: "https://images.openai.com/static-rsc-4/rN3MsWrPPlESMZZ5J0TcU9STgxr8qdw9LXeAcUUbw88NtssCHwZmvrZvotawvKkx6rKtsngDD6OfwMM5R_PiQAQnPHngP3Kj-NdbHpS72G29wx-1bAYTM3j8TT_jZk3AaoL0bo9v07G7jgq1IbfJI5WkqMSM3V5Uw2VQGoqxlxH_7vWl-LYGuLnwzOelTkJ7?purpose=fullsize" },
            { name: "JMeter", level: 50, image: "https://jmeter.apache.org/images/jmeter.png" }
        ]
    },
    {
        title: "Languages",
        icon: Code2,
        skills: [
            { name: "Python", level: 90, image: "https://cdn.simpleicons.org/python" },
            { name: "Java", level: 70, image: "https://dac.digital/wp-content/uploads/2023/04/backend-java-1920x1200.png" },
            { name: "JavaScript", level: 90, image: "https://cdn.simpleicons.org/javascript" },
            { name: "TypeScript", level: 80, image: "https://cdn.simpleicons.org/typescript" },
            { name: "SQL", level: 60, image: "https://ineasysteps.com/wp-content/uploads/2023/06/008-1sql-logo-scaled.jpg" },
        ]
    },
    {
        title: "Frontend",
        icon: Layout,
        skills: [
            { name: "React.js", level: 90, image: "https://cdn.simpleicons.org/react" },
            { name: "Next.js 14", level: 85, image: "https://cdn.simpleicons.org/nextdotjs/white" },
            { name: "Tailwind CSS", level: 95, image: "https://cdn.simpleicons.org/tailwindcss" },
            { name: "Framer Motion", level: 80, image: "https://cdn.simpleicons.org/framer" },
            { name: "HTML5/CSS3", level: 95, image: "https://cdn.simpleicons.org/html5" }
        ]
    },
    {
        title: "Backend & Systems",
        icon: Server,
        skills: [
            { name: "Node.js", level: 70, image: "https://cdn.simpleicons.org/nodedotjs" },
            { name: "Express.js", level: 70, image: "https://cdn.simpleicons.org/express/white" },
            { name: "Docker", level: 70, image: "https://cdn.simpleicons.org/docker" },
            { name: "MongoDB", level: 80, image: "https://cdn.simpleicons.org/mongodb" },
            { name: "PostgreSQL", level: 85, image: "https://cdn.simpleicons.org/PostgreSQL" }
        ]
    },
    {
        title: "Tools & Platforms",
        icon: Settings,
        skills: [
            { name: "Git & GitHub", level: 90, image: "https://cdn.simpleicons.org/git" },
            { name: "Vercel", level: 90, image: "https://cdn.simpleicons.org/vercel/white" },
            { name: "Postman", level: 85, image: "https://cdn.simpleicons.org/postman" },
            { name: "VS Code", level: 95, image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
            { name: "Figma", level: 70, image: "https://cdn.simpleicons.org/figma" }
        ]
    }
];
