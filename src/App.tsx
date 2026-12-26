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
                Systems Modeling & Data Analysis Student @ Amirkabir University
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
              <p className="mt-4">Updated on: 2026-12-27</p>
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
                I hold an MSc in Industrial Engineering (Systems Modeling and
                Data Analysis) from Amirkabir University of Technology, where my
                thesis addressed the real-time optimization of road network
                configuration using reinforcement learning. This work led to a
                preprint on joint dynamic lane reversal and variable speed limit
                control using a Graphormer-based approach. Beyond my thesis, my
                coursework in Stochastic Processes and Game Theory has broadened
                my perspective to both single-agent and multi-agent optimization
                problems.
              </p>
              <h3 className="mt-4 text-xl font-semibold">Research Interests</h3>
              <ul className="list-disc list-inside">
                <li>
                  Reinforcement learning and sequential decision-making under
                  uncertainty
                </li>
                <li>
                  Deep learning for graph-structured, spatio-temporal, and
                  visual data
                </li>
                <li>
                  Intelligent transportation systems and network optimization
                </li>
                <li>
                  Data-driven and physics-enhanced modeling of dynamical systems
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
