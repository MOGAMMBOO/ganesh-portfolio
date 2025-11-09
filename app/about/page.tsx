import Navigation from '../components/Navigation';
import { SiArduino, SiEspressif } from 'react-icons/si';
import { FaJava, FaMicrochip } from 'react-icons/fa';
import { SiC, SiPython, SiMysql, SiNextdotjs, SiAmazon } from 'react-icons/si';

export default function About() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="pt-24 px-8 max-w-4xl mx-auto">
        <section className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">About Me</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </section>

        <div className="text-gray-300 space-y-6 text-lg leading-relaxed">
          <p>I'm a B.Tech student at Shah & Anchor Kutchhi Engineering College, Mahavir Education Trust's, specializing in Electronics and Computer Science Engineering with honors in Data Science, with a strong interest in VLSI, Artificial Intelligence, and System Development.</p>
          
          <p>I love blending electronics with intelligent automation to create meaningful projects. My passion lies in bridging the gap between hardware and software to build innovative solutions.</p>
          
          <div className="mt-8">
            <h3 className="text-2xl font-semibold mb-6 text-center text-white">Technologies I Work With</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-gray-800 p-4 rounded-lg">
                <h4 className="text-lg font-medium text-blue-400 mb-3">Programming Languages</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gray-700 text-sm rounded-full">Java</span>
                  <span className="px-3 py-1 bg-gray-700 text-sm rounded-full">C</span>
                  <span className="px-3 py-1 bg-gray-700 text-sm rounded-full">Python</span>
                  <span className="px-3 py-1 bg-gray-700 text-sm rounded-full">SQL</span>
                </div>
              </div>
              
              <div className="bg-gray-800 p-4 rounded-lg">
                <h4 className="text-lg font-medium text-blue-400 mb-3">Web Development</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gray-700 text-sm rounded-full">HTML</span>
                  <span className="px-3 py-1 bg-gray-700 text-sm rounded-full">CSS</span>
                  <span className="px-3 py-1 bg-gray-700 text-sm rounded-full">JavaScript</span>
                  <span className="px-3 py-1 bg-gray-700 text-sm rounded-full">Next.js</span>
                </div>
              </div>
              
              <div className="bg-gray-800 p-4 rounded-lg">
                <h4 className="text-lg font-medium text-blue-400 mb-3">AI/ML</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gray-700 text-sm rounded-full">TensorFlow</span>
                  <span className="px-3 py-1 bg-gray-700 text-sm rounded-full">Keras</span>
                  <span className="px-3 py-1 bg-gray-700 text-sm rounded-full">CNN</span>
                  <span className="px-3 py-1 bg-gray-700 text-sm rounded-full">Data Science</span>
                </div>
              </div>
              
              <div className="bg-gray-800 p-4 rounded-lg">
                <h4 className="text-lg font-medium text-blue-400 mb-3">Hardware</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gray-700 text-sm rounded-full">Arduino Uno</span>
                  <span className="px-3 py-1 bg-gray-700 text-sm rounded-full">ESP32</span>
                </div>
              </div>
              
              <div className="bg-gray-800 p-4 rounded-lg">
                <h4 className="text-lg font-medium text-blue-400 mb-3">Cloud</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gray-700 text-sm rounded-full">Basic AWS</span>
                </div>
              </div>
            </div>
          </div>
          
          <p className="text-center text-xl font-medium text-blue-400 mt-8">
            My goal is to pursue a career as a VLSI Engineer and eventually build an AI-driven automation business, developing innovative solutions that merge intelligent systems with real-world electronics.
          </p>
        </div>
      </main>
    </div>
  );
}