

import { Link as ScrollLink } from 'react-scroll';


const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white py-8 mt-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8">
      
        <div>
          <h3 className="text-xl font-bold mb-2"> Event Hub</h3>
          <p className="text-sm">
            Bringing your  events to life. Streamline planning and engagement — all in one place.
          </p>
        </div>

        <div>
        <h4 className="font-semibold mb-2">Quick Links</h4>
        <ul className="space-y-1 text-sm">
          <li>
            <ScrollLink 
              to="hero" 
              smooth={true} 
              duration={500} 
              offset={-70} 
              className="cursor-pointer hover:underline"
            >
              Home
            </ScrollLink>
          </li>
          <li>
            <ScrollLink 
              to="about" 
              smooth={true} 
              duration={500} 
              offset={-70}
              className="cursor-pointer hover:underline"
            >
              About
            </ScrollLink>
          </li>
        </ul>
      </div>

        <div>
          <h4 className="font-semibold mb-2">Contact Us</h4>
          <p className="text-sm">Email: eventhub@gmail.com</p>
          <p className="text-sm">Phone: +91 12345 67890</p>
          <p className="text-sm">Location: Erode, India</p>
        </div>
      </div>

  
      <div className="text-center text-sm mt-8 text-gray-300">
      @2025 Campus Events. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
