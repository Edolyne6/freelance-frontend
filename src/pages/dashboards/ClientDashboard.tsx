import React from 'react';
import { Helmet } from 'react-helmet-async';

const ClientDashboard: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Client Dashboard - Freelance Marketplace</title>
      </Helmet>
      
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Client Dashboard</h1>
            <p className="mt-2 text-sm text-gray-600">Manage your projects, hired freelancers, and budget</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <span className="text-2xl">📝</span>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Posted Jobs</dt>
                      <dd className="text-lg font-medium text-gray-900">8</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <span className="text-2xl">👥</span>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Hired Freelancers</dt>
                      <dd className="text-lg font-medium text-gray-900">5</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <span className="text-2xl">💰</span>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Total Spent</dt>
                      <dd className="text-lg font-medium text-gray-900">$18,750</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <span className="text-2xl">✅</span>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Completed</dt>
                      <dd className="text-lg font-medium text-gray-900">6</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Active Projects */}
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Active Projects</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">E-commerce Platform</h4>
                        <p className="text-sm text-gray-600">Freelancer: John Smith</p>
                        <div className="mt-2 flex items-center text-xs text-gray-500">
                          <span>Budget: $5,000</span>
                          <span className="ml-4">Progress: 75%</span>
                        </div>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        On Track
                      </span>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">Mobile App Development</h4>
                        <p className="text-sm text-gray-600">Freelancer: Sarah Johnson</p>
                        <div className="mt-2 flex items-center text-xs text-gray-500">
                          <span>Budget: $8,000</span>
                          <span className="ml-4">Progress: 40%</span>
                        </div>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        In Progress
                      </span>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">Brand Identity Design</h4>
                        <p className="text-sm text-gray-600">Freelancer: Mike Chen</p>
                        <div className="mt-2 flex items-center text-xs text-gray-500">
                          <span>Budget: $2,500</span>
                          <span className="ml-4">Progress: 90%</span>
                        </div>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Review
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href="/my-projects"
                    className="text-sm font-medium text-blue-600 hover:text-blue-500"
                  >
                    View all projects →
                  </a>
                </div>
              </div>
            </div>

            {/* Recent Job Posts */}
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Recent Job Posts</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">Full-Stack Web Developer</h4>
                        <p className="text-sm text-gray-600">$3,000 - $5,000</p>
                        <div className="mt-2 text-xs text-gray-500">
                          12 proposals received
                        </div>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Active
                      </span>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">Content Writer</h4>
                        <p className="text-sm text-gray-600">$500 - $800</p>
                        <div className="mt-2 text-xs text-gray-500">
                          6 proposals received
                        </div>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        Reviewing
                      </span>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">SEO Specialist</h4>
                        <p className="text-sm text-gray-600">$1,200 - $2,000</p>
                        <div className="mt-2 text-xs text-gray-500">
                          Freelancer hired
                        </div>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        Filled
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href="/my-job-posts"
                    className="text-sm font-medium text-blue-600 hover:text-blue-500"
                  >
                    View all job posts →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Payment & Budget Overview */}
          <div className="mt-8">
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Payment & Budget Overview</h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">$5,250</div>
                    <div className="text-sm text-gray-500">Available Balance</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">$3,750</div>
                    <div className="text-sm text-gray-500">In Escrow</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">$18,750</div>
                    <div className="text-sm text-gray-500">Total Paid</div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button className="flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                    Add Funds
                  </button>
                  <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                    Payment History
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8 bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <span className="mr-2">📝</span>
                  Post New Job
                </button>
                <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <span className="mr-2">👥</span>
                  Find Freelancers
                </button>
                <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <span className="mr-2">💬</span>
                  Messages
                </button>
                <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <span className="mr-2">📊</span>
                  Reports
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ClientDashboard;
