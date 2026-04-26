import React from "react";

export default function Portfolio() {
  return (
    <div className="bg-gray-100 text-gray-900 font-sans">

      {/* ===== Navbar ===== */}
      <nav className="bg-blue-900 text-white px-10 py-4 flex justify-between">
        <h1 className="font-bold text-lg">Jiaming Chen</h1>
        <div className="flex gap-6 text-sm">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* ===== Hero ===== */}
      <section className="px-10 py-16 bg-white">
        <h1 className="text-4xl font-bold mb-4">
          Robotics Engineer Portfolio
        </h1>
        <p className="text-gray-600 max-w-2xl">
          Focused on robotic arm control, motion planning, and real-world system integration.
          Passionate about turning algorithms into physical execution.
        </p>
      </section>

      {/* ===== Featured Project（类似你图里的文章） ===== */}
      <section className="px-10 py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto flex gap-8">

          {/* 左侧图片 */}
          <img
            src="/project1.png"
            alt="project"
            className="w-64 h-64 object-cover rounded-lg"
          />

          {/* 右侧内容 */}
          <div>
            <h2 className="text-2xl font-bold mb-2">
              Robotic Arm Control System
            </h2>

            <p className="text-sm text-gray-500 mb-2">
              2026 | Robotics Project
            </p>

            <p className="text-gray-700 mb-4">
              Developed a robotic arm control pipeline including forward and inverse kinematics,
              Jacobian-based velocity control, and trajectory execution in simulation.
              Integrated system-level logic with state machines and multi-team collaboration.
            </p>

            <div className="flex gap-4 text-sm">
              <a href="#" className="text-blue-600 font-semibold">
                GitHub
              </a>
              <a href="/report.pdf" className="text-green-600 font-semibold">
                PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Project List ===== */}
      <section id="projects" className="px-10 py-16 bg-white">
        <h2 className="text-2xl font-bold mb-8">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-gray-50 p-6 rounded-lg shadow">
            <h3 className="font-semibold text-lg">
              Multi-Robot System
            </h3>
            <p className="text-gray-600 mt-2">
              Designed a distributed robotic system with communication,
              scheduling, and execution across multiple teams.
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg shadow">
            <h3 className="font-semibold text-lg">
              Autonomous Robot Car
            </h3>
            <p className="text-gray-600 mt-2">
              Built an autonomous vehicle using sensors and PID control
              for stable navigation.
            </p>
          </div>

        </div>
      </section>

      {/* ===== Skills ===== */}
      <section id="skills" className="px-10 py-16 bg-gray-50">
        <h2 className="text-2xl font-bold mb-6">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-gray-700">
          <p>Python</p>
          <p>ROS2</p>
          <p>MATLAB</p>
          <p>Control Systems</p>
          <p>Motion Planning</p>
          <p>C++</p>
          <p>Gazebo</p>
          <p>CAD / NX</p>
        </div>
      </section>

      {/* ===== Contact ===== */}
      <section id="contact" className="px-10 py-16 bg-blue-900 text-white text-center">
        <h2 className="text-2xl font-bold mb-4">Contact</h2>

        <p>Email: your_email@gmail.com</p>
        <p>GitHub: github.com/yourname</p>
        <p>LinkedIn: linkedin.com/in/yourname</p>
      </section>

    </div>
  );
}