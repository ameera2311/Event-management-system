
import {  useNavigate } from 'react-router-dom';
import { scroller } from 'react-scroll';

const Hero = () => {
  const navigate = useNavigate();

  const scrollToUpcoming = () => {
    scroller.scrollTo('upcoming', {
      smooth: true,
      duration: 600,
      offset: -70,
    });
  };

  return (
   <section id="hero" className="bg-blue-100 py-42 px-8 flex items-center justify-center px-4">

      <div className="max-w-2xl text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
           Simplify Your Events with Ease
        </h2>
        <p className="text-lg text-gray-700 mb-8">
        Easily organize events, register participants, and handle everything in between  all with a single platform
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={scrollToUpcoming}
            className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
          >
            Get Started
          </button>
          <button
            onClick={() => navigate('/events')}
            className="border border-blue-600 text-blue-600 px-6 py-3 rounded hover:bg-blue-100"
          >
            View Events
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
