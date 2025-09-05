import React from 'react';
import { Helmet } from 'react-helmet-async';

const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Freelance Marketplace - Connect with Top Talent</title>
        <meta name="description" content="Find skilled freelancers for your projects or discover new opportunities as a freelancer. Join our marketplace today." />
      </Helmet>
      
      <div className="bg-white">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="relative z-10 pb-8 bg-transparent sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
              <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                <div className="sm:text-center lg:text-left">
                  <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
                    <span className="block xl:inline">Find the perfect</span>{' '}
                    <span className="block text-yellow-400 xl:inline">freelancer</span>
                  </h1>
                  <p className="mt-3 text-base text-gray-100 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                    Connect with talented freelancers from around the world. Post your project,
                    receive proposals, and collaborate seamlessly.
                  </p>
                  <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                    <div className="rounded-md shadow">
                      <a
                        href="/tasks"
                        className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                      >
                        Find Work
                      </a>
                    </div>
                    <div className="mt-3 sm:mt-0 sm:ml-3">
                      <a
                        href="/tasks/create"
                        className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-500 hover:bg-blue-600 md:py-4 md:text-lg md:px-10"
                      >
                        Post a Job
                      </a>
                    </div>
                  </div>
                </div>
              </main>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:text-center">
              <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Features</h2>
              <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                Everything you need to succeed
              </p>
            </div>

            <div className="mt-10">
              <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
                <div className="relative">
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                    💼
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Project Management</p>
                  <dd className="mt-2 ml-16 text-base text-gray-500">
                    Track project milestones, manage payments, and communicate with your team.
                  </dd>
                </div>

                <div className="relative">
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                    💰
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Secure Payments</p>
                  <dd className="mt-2 ml-16 text-base text-gray-500">
                    Escrow system ensures safe payments for both clients and freelancers.
                  </dd>
                </div>

                <div className="relative">
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                    💬
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Real-time Chat</p>
                  <dd className="mt-2 ml-16 text-base text-gray-500">
                    Communicate instantly with built-in messaging and file sharing.
                  </dd>
                </div>

                <div className="relative">
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                    ⭐
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Rating System</p>
                  <dd className="mt-2 ml-16 text-base text-gray-500">
                    Build your reputation with reviews and ratings from completed projects.
                  </dd>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;
