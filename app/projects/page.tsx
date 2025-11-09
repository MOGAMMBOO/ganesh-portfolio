import Navigation from '../components/Navigation';

export default function Projects() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="pt-24 px-8 max-w-6xl mx-auto">
        <section className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">My Projects</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </section>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-750 transition-colors">
            <div className="text-3xl mb-4">🩺</div>
            <h3 className="text-xl font-bold mb-3">Lung Disease Detection Using CNN</h3>
            <p className="text-gray-400 mb-4">AI-based system that detects pneumonia from chest X-ray images using Convolutional Neural Networks. Achieved high accuracy in medical image classification.</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-blue-600 text-sm rounded-full">Python</span>
              <span className="px-3 py-1 bg-green-600 text-sm rounded-full">TensorFlow</span>
              <span className="px-3 py-1 bg-purple-600 text-sm rounded-full">CNN</span>
              <span className="px-3 py-1 bg-red-600 text-sm rounded-full">Healthcare AI</span>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-750 transition-colors">
            <div className="text-3xl mb-4">🛒</div>
            <h3 className="text-xl font-bold mb-3">E-commerce Website</h3>
            <p className="text-gray-400 mb-4">A web platform to browse and buy electronic components easily. Built with modern web technologies for seamless user experience.</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-blue-600 text-sm rounded-full">Web Development</span>
              <span className="px-3 py-1 bg-green-600 text-sm rounded-full">E-commerce</span>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-750 transition-colors">
            <div className="text-3xl mb-4">⚙️</div>
            <h3 className="text-xl font-bold mb-3">Light Frequency Synchronization</h3>
            <p className="text-gray-400 mb-4">Hardware project using Arduino, modulators, and sensors that creates the illusion of still motion through light frequency synchronization.</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-purple-600 text-sm rounded-full">Arduino</span>
              <span className="px-3 py-1 bg-yellow-600 text-sm rounded-full">Hardware</span>
              <span className="px-3 py-1 bg-red-600 text-sm rounded-full">Sensors</span>
            </div>
          </div>
        </div>


      </main>
    </div>
  );
}