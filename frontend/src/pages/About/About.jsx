import { NavLink } from 'react-router'

import FeatureCard from '@aboutPage/components/FeatureCard';
import { PathDecoration } from '@/components/Decorations';
import { NavButton } from '@/components/Button';
import TargetUsersCard from '@aboutPage/components/TargetUsersCard';

const About = () => {
  return (
    <section className="container mx-auto px-6 py-12 max-w-4xl text-gray-200">
      {/* decoration */}
      <PathDecoration className='scale-y-150' />

      <NavButton className="inline-block -mt-10">
        <span className='inline-block text-base rotate-x-180 -translate-y-0.5 mr-1'>↩</span> Return Home
      </NavButton>

      {/* Title */}
      <h1 className="text-3xl font-semibold mt-4 mb-8">Learn More About Reavel Post</h1>
      <hr className='mb-8 opacity-40' />

      {/* What is */}
      <h2 className="text-xl font-semibold mb-3">What is Reavel Post?</h2>
      <p className="mb-8 ">
        Reavel Post is the simplest way to publish your ideas online.
        No setup, no distractions—just write and share instantly.
      </p>

      {/* Why */}
      <h2 className="text-xl font-semibold mb-3">Why Choose Reavel Post?</h2>
      <p className="mb-8 ">
        We believe writing should be effortless. That’s why Reavel Post removes
        the usual barriers—complicated tools, cluttered interfaces, and endless ads—so you can
        focus on what really matters: your ideas.
      </p>

      <div className='my-4 grid grid-cols-2 gap-4'>

        {/* Features */}
        <FeatureCard />

        {/* Who is it for */}
        <TargetUsersCard />
      </div>

      {/* Testimonials */}
      <h2 className="text-xl font-semibold mb-3">What Users Say</h2>
      <p className="mb-8 ">
        Trusted by 100+ users who value simplicity and speed.
        Many have called Reavel Post “the easiest writing tool” they’ve ever used.
      </p>

      {/* CTA */}
      <h2 className="text-xl font-semibold mb-3">Start Writing Today</h2>
      <p className="mb-8 ">
        Reavel Post is free to try and effortless to use. Write your first post in minutes—no setup required.
      </p>

      <NavLink to="/posts/create" className="inline-block mt-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium">
        Try for Free
      </NavLink>
    </section>
  );
};

export default About;
