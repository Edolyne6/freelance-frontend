import React from 'react';
import { Helmet } from 'react-helmet-async';

const FreelancerDashboard: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Freelancer Dashboard - Freelance Marketplace</title>
      </Helmet>
      
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Freelancer Dashboard</h1>
            <p className="mt-2 text-sm text-gray-600">Manage your projects, earnings, and profile</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <span className="text-2xl">💼</span>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Active Projects</dt>
                      <dd className="text-lg font-medium text-gray-900">3</dd>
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
                      <dt className="text-sm font-medium text-gray-500 truncate">Total Earnings</dt>
                      <dd className="text-lg font-medium text-gray-900">$12,450</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <span className="text-2xl">⭐</span>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Average Rating</dt>
                      <dd className="text-lg font-medium text-gray-900">4.8/5</dd>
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
                      <dd className="text-lg font-medium text-gray-900">24</dd>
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
                        <h4 className="text-sm font-medium text-gray-900">E-commerce Website Development</h4>
                        <p className="text-sm text-gray-600">React + Node.js application</p>
                        <div className="mt-2 flex items-center text-xs text-gray-500">
                          <span>Due: Dec 15, 2024</span>
                          <span className="ml-4">Progress: 65%</span>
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
                        <h4 className="text-sm font-medium text-gray-900">Mobile App UI Design</h4>
                        <p className="text-sm text-gray-600">iOS and Android designs</p>
                        <div className="mt-2 flex items-center text-xs text-gray-500">
                          <span>Due: Dec 10, 2024</span>
                          <span className="ml-4">Progress: 30%</span>
                        </div>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Active
                      </span>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">Content Writing Project</h4>
                        <p className="text-sm text-gray-600">Blog posts and website copy</p>
                        <div className="mt-2 flex items-center text-xs text-gray-500">
                          <span>Due: Dec 20, 2024</span>
                          <span className="ml-4">Progress: 80%</span>
                        </div>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Review
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href="/projects"
                    className="text-sm font-medium text-blue-600 hover:text-blue-500"
                  >
                    View all projects →
                  </a>
                </div>
              </div>
            </div>

            {/* Recent Proposals */}
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Recent Proposals</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">Data Analysis Dashboard</h4>
                        <p className="text-sm text-gray-600">$2,500 - Fixed Price</p>
                        <div className="mt-2 text-xs text-gray-500">
                          Submitted 2 days ago
                        </div>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        Pending
                      </span>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">WordPress Theme Development</h4>
                        <p className="text-sm text-gray-600">$1,800 - Fixed Price</p>
                        <div className="mt-2 text-xs text-gray-500">
                          Submitted 5 days ago
                        </div>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        Declined
                      </span>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">Logo Design Package</h4>
                        <p className="text-sm text-gray-600">$500 - Fixed Price</p>
                        <div className="mt-2 text-xs text-gray-500">
                          Submitted 1 week ago
                        </div>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Accepted
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href="/proposals"
                    className="text-sm font-medium text-blue-600 hover:text-blue-500"
                  >
                    View all proposals →
                  </a>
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
                  <span className="mr-2">🔍</span>
                  Find New Jobs
                </button>
                <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <span className="mr-2">📝</span>
                  Update Profile
                </button>
                <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <span className="mr-2">💬</span>
                  Messages
                </button>
                <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <span className="mr-2">📊</span>
                  Analytics
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FreelancerDashboard;
