

const About = () => (
  <section className="py-16 px-8 max-w-6xl mx-auto text-gray-800">
    <h2 className="text-4xl font-bold text-blue-800 mb-6 text-center">About Our Platform</h2>

    <p className="text-lg leading-relaxed mb-6 text-center">
      We are building a smart, unified platform that revolutionizes how  events are organized, discovered, and attended.
      From cultural festivals to workshops, our mission is to simplify the entire event lifecycle for both organizers and user.
    </p>

    <div className="grid md:grid-cols-2 gap-6 my-10">
      <div>
        <h3 className="text-xl font-semibold text-blue-700 mb-2"> Centralized Scheduling</h3>
        <p>Organize all your events in one place with easy date management and instant updates.</p>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-blue-700 mb-2"> Admin  System</h3>
        <p>Secure admin dashboard for faculty to create, update and manage event  quickly.</p>
      </div>
    
    </div>

  
  </section>
);

export default About;
