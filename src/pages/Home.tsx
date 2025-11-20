import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "react-router";
import { Github, Dribbble, Figma, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);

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
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-[#abb2bf] hover:text-white transition-colors">
              <span className="text-[#c778dd]">#</span>home
            </a>
            <a href="#works" className="text-[#abb2bf] hover:text-white transition-colors">
              <span className="text-[#c778dd]">#</span>works
            </a>
            <a href="#about-me" className="text-[#abb2bf] hover:text-white transition-colors">
              <span className="text-[#c778dd]">#</span>about-me
            </a>
            <a href="#contacts" className="text-[#abb2bf] hover:text-white transition-colors">
              <span className="text-[#c778dd]">#</span>contacts
            </a>
            <select className="bg-transparent border-none text-[#abb2bf] cursor-pointer">
              <option>EN</option>
            </select>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-[#abb2bf] hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-[#abb2bf]/20 bg-[#282c33]"
            >
              <div className="flex flex-col px-4 py-4 space-y-4">
                <a 
                  href="#home" 
                  className="text-[#abb2bf] hover:text-white transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="text-[#c778dd]">#</span>home
                </a>
                <a 
                  href="#works" 
                  className="text-[#abb2bf] hover:text-white transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="text-[#c778dd]">#</span>works
                </a>
                <a 
                  href="#about-me" 
                  className="text-[#abb2bf] hover:text-white transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="text-[#c778dd]">#</span>about-me
                </a>
                <a 
                  href="#contacts" 
                  className="text-[#abb2bf] hover:text-white transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="text-[#c778dd]">#</span>contacts
                </a>
                <select className="bg-transparent border border-[#abb2bf]/30 text-[#abb2bf] cursor-pointer p-2 rounded">
                  <option>EN</option>
                </select>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Social Links Sidebar */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-2 items-center"
      >
        <div className="w-px h-32 bg-[#abb2bf]" />
        <a
          href="https://github.com/harsh7274v"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 hover:text-[#c778dd] transition-colors text-[#abb2bf]"
        >
          <Github className="w-5 h-5" />
        </a>
        <a
          href="https://dribbble.com"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 hover:text-[#c778dd] transition-colors text-[#abb2bf]"
        >
          <Dribbble className="w-5 h-5" />
        </a>
        <a
          href="https://figma.com"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 hover:text-[#c778dd] transition-colors text-[#abb2bf]"
        >
          <Figma className="w-5 h-5" />
        </a>
      </motion.div>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative border-2 border-[#abb2bf]/30 p-6 sm:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-8"
              >
                <h1 className="text-2xl sm:text-3xl font-semibold leading-relaxed">
                  Harsh Vardhan is a <span className="text-[#c778dd]">web designer</span> and{" "}
                  <span className="text-[#c778dd]">front-end developer</span>
                </h1>
                
                <p className="text-[#abb2bf]">
                  He crafts responsive websites where technologies meet creativity
                </p>

                <Button
                  asChild
                  className="bg-transparent border border-[#c778dd] text-white hover:bg-[#c778dd]/10 px-4 py-2"
                >
                  <a
                    href="https://linkedin.com/harsh0204"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Contact me!!
                  </a>
                </Button>
              </motion.div>

              {/* Right Content - Profile Image */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative"
              >
                {/* Geometric decorative elements */}
                <div className="absolute top-0 right-12 w-24 h-24 border border-[#c778dd]/50" />
                <div className="absolute top-6 right-6 w-24 h-24 border border-[#c778dd]/30" />
                
                {/* Dots decoration bottom right */}
                <div className="absolute bottom-16 right-0 grid grid-cols-5 gap-1">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div key={i} className="w-1 h-1 bg-[#abb2bf]/50" />
                  ))}
                </div>

                {/* Profile placeholder */}
                <div className="relative z-10 bg-[#282c33]">
                  <div className="aspect-square bg-[#282c33] flex items-center justify-center">
                    <img 
                      src="/assets/group_46.png" 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        console.error('Failed to load image');
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="border border-[#abb2bf]/30 p-2 flex items-center gap-2 bg-[#282c33]">
                    <div className="w-3 h-3 bg-[#c778dd]" />
                    <span className="text-sm text-[#abb2bf]">
                      Currently working on <span className="text-white font-semibold">Freelance</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative border border-[#abb2bf]/30 p-8"
          >
            <div className="absolute -top-3 left-4 bg-[#282c33] px-2">
              <span className="text-2xl text-[#abb2bf]">"</span>
            </div>
            <p className="text-xl text-white text-center mb-4">
              With great power comes great electricity bill
            </p>
            <div className="absolute -bottom-3 right-4 bg-[#282c33] px-2">
              <span className="text-2xl text-[#abb2bf]">"</span>
            </div>
            <div className="border-t border-[#abb2bf]/30 pt-4 mt-4">
              <p className="text-right text-[#abb2bf]">- Dr. Who</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-medium mb-12">
              <span className="text-[#c778dd]">#</span>
              <span className="text-white">experience</span>
            </h2>
            <div className="space-y-6">
              {/* Outlier.ai */}
              <div className="border border-[#abb2bf]/30 p-6 hover:border-[#c778dd]/50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-4">
                  <div>
                    <h3 className="text-white font-semibold text-lg">Coding Expert - AI Training</h3>
                    <p className="text-[#c778dd]">Outlier.ai</p>
                  </div>
                  <span className="text-[#abb2bf] text-sm">Nov 2024 - Jan 2025</span>
                </div>
                <p className="text-[#abb2bf] mb-4">
                  Working remotely as a coding expert to train AI models and improve their programming capabilities.
                </p>
                <div className="mb-4">
                  <h4 className="text-white font-medium mb-2">Key Achievements & Responsibilities</h4>
                  <ul className="list-disc list-inside text-[#abb2bf] text-sm space-y-1">
                    <li>Contributing to AI model training through code review and optimization</li>
                    <li>Helping improve AI's understanding of programming concepts and best practices</li>
                    <li>Working on diverse programming problems to enhance AI's capabilities</li>
                    <li>Collaborating with AI training team to ensure high-quality code generation</li>
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">Python</span>
                  <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">JavaScript</span>
                  <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">AI/ML</span>
                  <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">Code Review</span>
                  <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">Problem Solving</span>
                </div>
              </div>

              {/* CipherSchools */}
              <div className="border border-[#abb2bf]/30 p-6 hover:border-[#c778dd]/50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-4">
                  <div>
                    <h3 className="text-white font-semibold text-lg">Frontend Developer</h3>
                    <p className="text-[#c778dd]">CipherSchools</p>
                  </div>
                  <span className="text-[#abb2bf] text-sm">Jan 2025 - Mar 2025</span>
                </div>
                <ul className="list-disc list-inside text-[#abb2bf] text-sm space-y-1">
                  <li>Engineered responsive user interfaces using Next.js and Tailwind CSS, improving page load speed by 35%</li>
                  <li>Redesigned the learning dashboard to enhance accessibility and boost user engagement by 20%</li>
                </ul>
              </div>

              {/* GirlScript Summer of Code */}
              <div className="border border-[#abb2bf]/30 p-6 hover:border-[#c778dd]/50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-4">
                  <div>
                    <h3 className="text-white font-semibold text-lg">Open Source Contributor</h3>
                    <p className="text-[#c778dd]">GirlScript Summer of Code (GSSOC)</p>
                  </div>
                  <span className="text-[#abb2bf] text-sm">2025</span>
                </div>
                <p className="text-[#abb2bf] mb-4">
                  Contributed to open source projects as part of the GirlScript Summer of Code program.
                </p>
                <div className="mb-4">
                  <h4 className="text-white font-medium mb-2">Key Achievements & Responsibilities</h4>
                  <ul className="list-disc list-inside text-[#abb2bf] text-sm space-y-1">
                    <li>Contributed to multiple open source projects during the program</li>
                    <li>Improved code quality and documentation</li>
                    <li>Collaborated with other contributors and maintainers</li>
                    <li>Enhanced project features and fixed bugs</li>
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">Open Source</span>
                  <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">Git</span>
                  <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">GitHub</span>
                  <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">Collaboration</span>
                  <span className="text-xs border border-[#abb2bf]/30 px-2 py-1 text-[#abb2bf]">Code Review</span>
                </div>
              </div>

              {/* Fiverr */}
              <div className="border border-[#abb2bf]/30 p-6 hover:border-[#c778dd]/50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-4">
                  <div>
                    <h3 className="text-white font-semibold text-lg">Freelance Developer</h3>
                    <p className="text-[#c778dd]">Fiverr</p>
                  </div>
                  <span className="text-[#abb2bf] text-sm">2025 - Present</span>
                </div>
                <p className="text-[#abb2bf]">
                  Working as a freelance developer, providing coding services to various clients.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Works Section */}
      <section id="works" className="py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-2xl sm:text-3xl font-medium">
                <span className="text-[#c778dd]">#</span>
                <span className="text-white">projects</span>
              </h2>
              <button
                type="button"
                onClick={() => setShowAllProjects((prev) => !prev)}
                className="text-white hover:text-[#c778dd] transition-colors"
                aria-expanded={showAllProjects}
              >
                {showAllProjects ? "Show less <~~" : "View all ~~>"}
              </button>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {showAllProjects && (
                <div className="border border-[#abb2bf]/30 overflow-hidden hover:border-[#c778dd]/50 transition-colors group cursor-pointer">
                  <div className="aspect-video bg-[#282c33] border-b border-[#abb2bf]/30">
                    <img
                      src="/assets/4.png"
                      alt="Confiido preview"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4 space-y-3 bg-[#282c33]">
                    <div className="text-sm text-[#abb2bf] border border-[#abb2bf]/30 inline-block px-2 py-1">
                      Next.js Razorpay Firebase
                    </div>
                    <h3 className="font-medium text-white text-xl">
                      Confiido
                    </h3>
                    <p className="text-sm text-[#abb2bf]">
                      Subscription-based platform integrating Razorpay payments with Firebase-backed user management.
                    </p>
                    <div className="flex gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-[#c778dd] text-white hover:bg-[#c778dd]/10"
                        asChild
                      >
                        <a
                          href="https://confiido.in"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live &lt;~&gt;
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Project 1 - Expense Tracker */}
              <div className="border border-[#abb2bf]/30 overflow-hidden hover:border-[#c778dd]/50 transition-colors group cursor-pointer">
                <div className="aspect-video bg-[#282c33] border-b border-[#abb2bf]/30">
                  <img
                    src="/assets/1.png"
                    alt="Expense Tracker preview"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 space-y-3 bg-[#282c33]">
                  <div className="text-sm text-[#abb2bf] border border-[#abb2bf]/30 inline-block px-2 py-1">
                    Next.js TypeScript Tailwind Firebase
                  </div>
                  <h3 className="font-medium text-white text-xl">
                    Expense Tracker (PWA)
                  </h3>
                  <p className="text-sm text-[#abb2bf]">
                    A full-stack progressive web application for tracking personal expenses and income with real-time updates
                  </p>
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-[#c778dd] text-white hover:bg-[#c778dd]/10"
                      asChild
                    >
                      <a
                        href="https://budeeext.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live &lt;~&gt;
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Project 2 - AnaQuest */}
              <div className="border border-[#abb2bf]/30 overflow-hidden hover:border-[#c778dd]/50 transition-colors group cursor-pointer">
                <div className="aspect-video bg-[#282c33] border-b border-[#abb2bf]/30">
                  <img
                    src="/assets/2.png"
                    alt="AnaQuest preview"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 space-y-3 bg-[#282c33]">
                  <div className="text-sm text-[#abb2bf] border border-[#abb2bf]/30 inline-block px-2 py-1">
                    Next.js MongoDB OpenAI
                  </div>
                  <h3 className="font-medium text-white text-xl">
                    AnaQuest - Smart EdTech Platform
                  </h3>
                  <p className="text-sm text-[#abb2bf]">
                    Smart EdTech platform with AI-generated quizzes and real-time feedback for competitive exams
                  </p>
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-[#c778dd] text-white hover:bg-[#c778dd]/10"
                      asChild
                    >
                      <a
                        href="https://anaquest-ixfp.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live &lt;~&gt;
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Project 3 - Gemini AI */}
              <div className="border border-[#abb2bf]/30 overflow-hidden hover:border-[#c778dd]/50 transition-colors group cursor-pointer">
                <div className="aspect-video bg-[#282c33] border-b border-[#abb2bf]/30">
                  <img
                    src="/assets/3.png"
                    alt="Gemini AI preview"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 space-y-3 bg-[#282c33]">
                  <div className="text-sm text-[#abb2bf] border border-[#abb2bf]/30 inline-block px-2 py-1">
                    React Node.js MongoDB Redux
                  </div>
                  <h3 className="font-medium text-white text-xl">
                    Gemini AI Web App
                  </h3>
                  <p className="text-sm text-[#abb2bf]">
                    Interactive chat application with Google Gemini Pro API and OAuth V2 authentication
                  </p>
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-[#c778dd] text-white hover:bg-[#c778dd]/10"
                      asChild
                    >
                      <a
                        href="https://geminichatai.netlify.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live &lt;~&gt;
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about-me" className="py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-medium mb-12">
              <span className="text-[#c778dd]">#</span>
              <span className="text-white">about-me</span>
            </h2>
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-6 text-[#abb2bf]">
                <p>Hello, i'm Harsh Vardhan!</p>
                <p>
                  I'm a self-taught front-end developer based in India. I can develop responsive websites from scratch and raise them into modern user-friendly web experiences.
                </p>
                <p>
                  Transforming my creativity and knowledge into websites has been my passion for over a year. I have been helping various clients to establish their presence online. I always strive to learn about the newest technologies and frameworks.
                </p>
              </div>
              <div className="relative">
                <div className="absolute top-12 right-0 w-20 h-20 border border-[#abb2bf]/30" />
                <div className="absolute bottom-0 left-0 grid grid-cols-5 gap-1">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div key={i} className="w-1 h-1 bg-[#abb2bf]/50" />
                  ))}
                </div>
                <img 
                  src="/assets/Group_50.png" 
                  alt="About illustration" 
                  className="relative z-10 w-full max-w-md ml-auto"
                  onError={(e) => {
                    console.error('Failed to load about image');
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-medium mb-12">
              <span className="text-[#c778dd]">#</span>
              <span className="text-white">skills</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="border border-[#abb2bf]/30 p-4">
                <h3 className="text-white font-semibold mb-2 pb-2 border-b border-[#abb2bf]/30">Coding Languages</h3>
                <p className="text-[#abb2bf] text-sm">Java, JavaScript, C++</p>
              </div>
              <div className="border border-[#abb2bf]/30 p-4">
                <h3 className="text-white font-semibold mb-2 pb-2 border-b border-[#abb2bf]/30">Framework/Library</h3>
                <p className="text-[#abb2bf] text-sm">HTML5, CSS3, ReactJS, NodeJS, ExpressJS, Bootstrap, NextJS, RestfulAPIs</p>
              </div>
              <div className="border border-[#abb2bf]/30 p-4">
                <h3 className="text-white font-semibold mb-2 pb-2 border-b border-[#abb2bf]/30">Tools/Platform</h3>
                <p className="text-[#abb2bf] text-sm">MySQL, MongoDB, Git, GitHub, Postman, Vercel, shadcn/ui, clerk, Selenium, Cursor, Supabase</p>
              </div>
              <div className="border border-[#abb2bf]/30 p-4">
                <h3 className="text-white font-semibold mb-2 pb-2 border-b border-[#abb2bf]/30">Backend & APIs</h3>
                <p className="text-[#abb2bf] text-sm">Spring Boot, REST APIs, SQL & MySQL</p>
              </div>
              <div className="border border-[#abb2bf]/30 p-4">
                <h3 className="text-white font-semibold mb-2 pb-2 border-b border-[#abb2bf]/30">DevOps & Deployment</h3>
                <p className="text-[#abb2bf] text-sm">Docker, AWS Services, CI/CD, Web Performance Optimization</p>
              </div>
              <div className="border border-[#abb2bf]/30 p-4">
                <h3 className="text-white font-semibold mb-2 pb-2 border-b border-[#abb2bf]/30">Design & Tools</h3>
                <p className="text-[#abb2bf] text-sm">Figma, Adobe XD, Data Visualization, UI/UX Best Practices</p>
              </div>
              <div className="border border-[#abb2bf]/30 p-4 md:col-span-3">
                <h3 className="text-white font-semibold mb-2 pb-2 border-b border-[#abb2bf]/30">CS Fundamentals</h3>
                <p className="text-[#abb2bf] text-sm">Data Structures & Algorithm, OOPs, Operating System, DBMS, Computer Networks</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-medium mb-12">
              <span className="text-[#c778dd]">#</span>
              <span className="text-white">certifications</span>
            </h2>
            <div className="space-y-4">
              <div className="border border-[#abb2bf]/30 p-4 hover:border-[#c778dd]/50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <h3 className="text-white font-medium">Agentic AI by Coursera</h3>
                  <span className="text-[#abb2bf] text-sm">Nov 2025</span>
                </div>
              </div>
              <div className="border border-[#abb2bf]/30 p-4 hover:border-[#c778dd]/50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <h3 className="text-white font-medium">Cloud Computing Concepts by NPTEL</h3>
                  <span className="text-[#abb2bf] text-sm">Nov 2024</span>
                </div>
              </div>
              <div className="border border-[#abb2bf]/30 p-4 hover:border-[#c778dd]/50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <h3 className="text-white font-medium">Data Structures and Algorithms (Self-Paced) by GeeksforGeeks</h3>
                  <span className="text-[#abb2bf] text-sm">Jun 2024</span>
                </div>
              </div>
              <div className="border border-[#abb2bf]/30 p-4 hover:border-[#c778dd]/50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <h3 className="text-white font-medium">Server-side JavaScript with Node.js (NIIT) by Coursera</h3>
                  <span className="text-[#abb2bf] text-sm">Jan 2024</span>
                </div>
              </div>
              <div className="border border-[#abb2bf]/30 p-4 hover:border-[#c778dd]/50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <h3 className="text-white font-medium">Generative AI with Large Language Models by DeepLearning AI</h3>
                  <span className="text-[#abb2bf] text-sm">Apr 2024</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacts" className="py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-medium mb-12">
              <span className="text-[#c778dd]">#</span>
              <span className="text-white">contacts</span>
            </h2>
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-4">
                <p className="text-[#abb2bf]">
                  I'm open to work and looking for an opportunity for frontend developer role. However, if you have other request and questions please feel free to contact me
                </p>
              </div>
              <div className="border border-[#abb2bf]/30 p-4">
                <h3 className="text-white font-semibold mb-4">Message me here</h3>
                <div className="space-y-2 text-[#abb2bf]">
                  <p>Contact: 8092824136</p>
                  <p>Email: harshvardhan7274@gmail.com</p>
                </div>
              </div>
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