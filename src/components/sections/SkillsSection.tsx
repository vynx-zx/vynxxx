"use client";

import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiNodedotjs,
  SiFlask,
  SiGithub,
  SiFigma,
  SiUbuntu,
  SiC,
  SiAdobeaftereffects,
  SiAdobephotoshop,
  SiAdobepremierepro,
} from "react-icons/si";
import { TbBrandCpp } from "react-icons/tb";
import { FaJava, FaWindows, FaVideo } from "react-icons/fa";
import { CgVercel } from "react-icons/cg";
import { VscCodeOss } from "react-icons/vsc";
import { Marquee } from "@/components/ui/marquee";
import { Item } from "@/types";

const coreSkills: Item[] = [
  { name: "Java", icon: FaJava, url: "#", color: "#f89820" },
  { name: "JavaScript", icon: SiJavascript, url: "#", color: "#f7df1e" },
  { name: "TypeScript", icon: SiTypescript, url: "#", color: "#3178c6" },
  { name: "Python", icon: SiPython, url: "#", color: "#3776ab" },
  { name: "Node.js", icon: SiNodedotjs, url: "#", color: "#339933" },
  { name: "Flask", icon: SiFlask, url: "#", color: "#000000" },

  { name: "Vercel", icon: CgVercel, url: "#", color: "#000000" },
  { name: "GitHub", icon: SiGithub, url: "#", color: "#181717" },
  { name: "Figma", icon: SiFigma, url: "#", color: "#f24e1e" },
  { name: "VS Code", icon: VscCodeOss, url: "#", color: "#007acc" },

  // 🔧 FIXED HERE (CapCut icon issue)
  { name: "CapCut", icon: FaVideo, url: "#", color: "#00f2ea" },
  { name: "Premiere Pro", icon: SiAdobepremierepro, url: "#", color: "#9999ff" },
  { name: "After Effects", icon: SiAdobeaftereffects, url: "#", color: "#9999ff" },
  { name: "Photoshop", icon: SiAdobephotoshop, url: "#", color: "#31a8ff" },

  { name: "Ubuntu", icon: SiUbuntu, url: "#", color: "#e95420" },
  { name: "Windows", icon: FaWindows, url: "#", color: "#0078d6" },
  { name: "C", icon: SiC, url: "#", color: "#a8b9cc" },
  { name: "C++", icon: TbBrandCpp, url: "#", color: "#00599c" },
];

export default function SkillsSection() {
  return (
    <section className="space-y-8">
      <div className="flex items-center gap-2">
        <div className="h-[4px] w-[20px] bg-foreground/20 rounded-full" />
        <h2 className="text-xl sm:text-3xl font-bold">My Toolkit</h2>
      </div>

      <Marquee className="[--duration:35s]" pauseOnHover>
        {coreSkills.map((skill) => (
          <span
            key={skill.name}
            className="px-3 py-1 bg-foreground/10 rounded-full flex items-center gap-2 mx-2 cursor-default hover:bg-foreground/20 transition"
          >
            <skill.icon className="w-4 h-4" />
            <span className="text-sm">{skill.name}</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
