import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";

export default function Projects() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#282c33] text-white">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 bg-[#282c33] border-b border-[#abb2bf]/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer font-bold" onClick={() => navigate("/")}>
            <span className="text-white">Harsh Vardhan</span>
          </div>
          
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="text-[#abb2bf] hover:text-white"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </motion.nav>

      {/* Projects Section */}
      <section className="pt-32 pb-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl sm:text-4xl font-medium mb-4">
              <span className="text-[#c778dd]">#</span>
              <span className="text-white">projects</span>
            </h1>
            <p className="text-[#abb2bf] mb-12">List of my projects</p>

            <div className="grid md:grid-cols-3 gap-4">
              {/* Project 1 - Expense Tracker */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="border border-[#abb2bf]/30 overflow-hidden hover:border-[#c778dd]/50 transition-colors group cursor-pointer"
              >
                <div className="aspect-video bg-[#282c33] border-b border-[#abb2bf]/30" />
                <div className="p-4 space-y-3 bg-[#282c33]">
                  <div className="text-sm text-[#abb2bf] border border-[#abb2bf]/30 inline-block px-2 py-1">
                    Next.js TypeScript Tailwind Firebase
                  </div>
                  <h3 className="font-medium text-white text-xl">
                    Expense Tracker (PWA)
                  </h3>
                  <p className="text-sm text-[#abb2bf]">
                    A full-stack progressive web application for tracking personal expenses and income. Built with Next.js, Tailwind CSS, and TypeScript. Features real-time updates, secure authentication, and a responsive, PWA-optimized design.
                  </p>
                  <div className="flex flex-wrap gap-1 mb-2">
                    <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">Next.js</span>
                    <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">Tailwind CSS</span>
                    <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">TypeScript</span>
                    <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">Firebase</span>
                    <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">PWA</span>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-[#c778dd] text-white hover:bg-[#c778dd]/10"
                    >
                      Live &lt;~&gt;
                    </Button>
                  </div>
                </div>
              </motion.div>

              {/* Project 2 - AnaQuest */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="border border-[#abb2bf]/30 overflow-hidden hover:border-[#c778dd]/50 transition-colors group cursor-pointer"
              >
                <div className="aspect-video bg-[#282c33] border-b border-[#abb2bf]/30" />
                <div className="p-4 space-y-3 bg-[#282c33]">
                  <div className="text-sm text-[#abb2bf] border border-[#abb2bf]/30 inline-block px-2 py-1">
                    Next.js MongoDB OpenAI
                  </div>
                  <h3 className="font-medium text-white text-xl">
                    AnaQuest - Smart EdTech Platform
                  </h3>
                  <p className="text-sm text-[#abb2bf]">
                    AnaQuest is a smart EdTech platform that empowers students to practice analytical questions for competitive exams and placements with real-time feedback and adaptive learning. It combines full-stack software development with Generative AI to deliver personalized quizzes, AI-generated explanations, and dynamic performance summaries.
                  </p>
                  <div className="flex flex-wrap gap-1 mb-2">
                    <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">Next.js</span>
                    <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">TypeScript</span>
                    <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">Tailwind CSS</span>
                    <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">MongoDB</span>
                    <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">OpenAI API</span>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-[#c778dd] text-white hover:bg-[#c778dd]/10"
                    >
                      Live &lt;~&gt;
                    </Button>
                  </div>
                </div>
              </motion.div>

              {/* Project 3 - Gemini AI */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="border border-[#abb2bf]/30 overflow-hidden hover:border-[#c778dd]/50 transition-colors group cursor-pointer"
              >
                <div className="aspect-video bg-[#282c33] border-b border-[#abb2bf]/30" />
                <div className="p-4 space-y-3 bg-[#282c33]">
                  <div className="text-sm text-[#abb2bf] border border-[#abb2bf]/30 inline-block px-2 py-1">
                    React Node.js MongoDB Redux
                  </div>
                  <h3 className="font-medium text-white text-xl">
                    Gemini AI Web App
                  </h3>
                  <p className="text-sm text-[#abb2bf]">
                    Gemini AI is an innovative web application that brings an interactive chat experience with the help of Google Gemini Pro API. Built using Node.js, React.js, MongoDB, and Redux Toolkit, this app allows users to engage in text-based conversations with Gemini AI. The application features Google OAuth V2 for user authentication, enabling enhanced capabilities and personalization.
                  </p>
                  <div className="flex flex-wrap gap-1 mb-2">
                    <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">Node.js</span>
                    <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">React.js</span>
                    <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">MongoDB</span>
                    <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">Redux Toolkit</span>
                    <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">Google Gemini API</span>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-[#c778dd] text-white hover:bg-[#c778dd]/10"
                    >
                      Live &lt;~&gt;
                    </Button>
                  </div>
                </div>
              </motion.div>

              {/* Placeholder Projects 4-6 */}
              {[4, 5, 6].map((item) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: item * 0.1 }}
                  className="border border-[#abb2bf]/30 overflow-hidden hover:border-[#c778dd]/50 transition-colors group cursor-pointer"
                >
                  <div className="aspect-video bg-[#282c33] border-b border-[#abb2bf]/30" />
                  <div className="p-4 space-y-3 bg-[#282c33]">
                    <div className="text-sm text-[#abb2bf] border border-[#abb2bf]/30 inline-block px-2 py-1">
                      Coming Soon
                    </div>
                    <h3 className="font-medium text-white text-xl">
                      Project {item}
                    </h3>
                    <p className="text-sm text-[#abb2bf]">
                      More exciting projects coming soon...
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#abb2bf]/20 py-8 px-4 sm:px-8 mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <div className="font-bold text-white mb-2">Harsh Vardhan</div>
              <p className="text-[#abb2bf] text-sm">Web designer and front-end developer</p>
            </div>
            <div className="text-[#abb2bf] text-sm">© Copyright 2025. Made by Harsh Vardhan</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
