import profile from "@/assets/photo.jpg";
import { Header } from "@/components/header";
import { ThemeProvider } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import "./App.css";

export function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <ScrollArea className="h-[100vh] w-[100vw]">
        <div className="flex flex-col min-h-[100vh] relative">
          <Header />
          <div className="flex flex-col p-4 gap-4">
            <img src={profile} className="rounded-full mx-auto w-60" />
            <div className="text-center">
              <h2 className="text-2xl font-bold">Hamed Araab</h2>
              <span>
                Systems Modeling & Data Analytics Student @ Amirkabir University
                of Technology (Tehran Polytechnic)
              </span>
            </div>
            <div className="flex flex-row gap-4 mx-auto">
              <a href="mailto:hamed.araab.02@gmail.com">
                <Button>Email</Button>
              </a>
              <a href="https://linkedin.com/in/hamed-araab" target="_blank">
                <Button>LinkedIn</Button>
              </a>
              <a href="https://github.com/Hawmex" target="_blank">
                <Button>GitHub</Button>
              </a>
              <a href="https://www.kaggle.com/hamedaraab" target="_blank">
                <Button>Kaggle</Button>
              </a>
            </div>
            <div className="flex flex-col p-4 gap-4 max-w-7xl mx-auto">
              <p className="mt-4">Updated on: 2026-05-19</p>
              <h3 className="mt-4 text-xl font-semibold">Short Bio</h3>
              <p>
                I am a researcher at the intersection of optimization, machine
                learning, and decision-making under uncertainty, with a focus on
                real-world operational problems.
              </p>
              <p>
                My academic journey began with an interest in how data-driven
                methods and optimization can be applied to complex, real-world
                systems. During my undergraduate studies at Amirkabir University
                of Technology (Tehran Polytechnic), I worked on projects
                spanning hospital staff scheduling, production planning, and
                image analysis, which introduced me to the power of intelligent
                systems in practical settings.
              </p>
              <p>
                I am currently an MSc candidate in Industrial Engineering
                (Systems Modeling and Data Analysis) at Amirkabir University of
                Technology, where my research centers on the dynamic control of
                road networks and autonomous vehicle systems. My work sits at
                the crossroads of sequential decision-making, stochastic
                optimization, and transportation, where systems must act
                intelligently under uncertainty and without knowledge of future
                states. Beyond my thesis, my coursework in Stochastic Processes
                and Game Theory has broadened my research perspective to
                encompass both single-agent and multi-agent optimization
                problems, with applications in congestion management, traffic
                flow, and large-scale network design.
              </p>
              <h3 className="mt-4 text-xl font-semibold">Research Interests</h3>
              <ul className="list-disc list-inside">
                <li>
                  Data-driven optimization for transportation and logistics
                </li>
                <li>
                  Sequential and adaptive decision-making under uncertainty
                </li>
                <li>Robust and stochastic optimization</li>
                <li>
                  Operations research applied to urban and network systems
                </li>
              </ul>
              <h3 className="mt-4 text-xl font-semibold">Honors and Awards</h3>
              <ul className="list-disc list-inside">
                <li>
                  Awarded full government tuition scholarship for Master of
                  Science program. (2024)
                </li>
                <li>
                  Awarded full government tuition scholarship for Bachelor of
                  Science degree. (2020)
                </li>
                <li>
                  Ranked in top 1% among 155,000+ candidates in Iranian
                  University Entrance Exam. (2020)
                </li>
                <li>
                  Direct admission to NODET high school for exceptional academic
                  performance. (2017)
                </li>
                <li>
                  Selected for NODET middle school through competitive exam with
                  less than 1% acceptance rate. (2014)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </ScrollArea>
    </ThemeProvider>
  );
}
