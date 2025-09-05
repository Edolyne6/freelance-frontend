import React from 'react';
import { Helmet } from 'react-helmet-async';

const AdminDashboard: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Freelance Marketplace</title>
      </Helmet>
      
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="mt-2 text-sm text-gray-600">System overview and management</p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <span className="text-2xl">👥</span>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Total Users</dt>
                      <dd className="text-lg font-medium text-gray-900">2,847</dd>
                      <dd className="text-xs text-green-600">+12% from last month</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <span className="text-2xl">💼</span>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Active Projects</dt>
                      <dd className="text-lg font-medium text-gray-900">1,245</dd>
                      <dd className="text-xs text-blue-600">+8% from last month</dd>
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
                      <dt className="text-sm font-medium text-gray-500 truncate">Platform Revenue</dt>
                      <dd className="text-lg font-medium text-gray-900">$142,850</dd>
                      <dd className="text-xs text-green-600">+18% from last month</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <span className="text-2xl">⚠️</span>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Open Disputes</dt>
                      <dd className="text-lg font-medium text-gray-900">12</dd>
                      <dd className="text-xs text-red-600">Requires attention</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* User Management */}
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">User Management</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Total Freelancers</p>
                      <p className="text-2xl font-bold text-blue-600">1,456</p>
                    </div>
                    <button className="text-sm text-blue-600 hover:text-blue-500">View All</button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Total Clients</p>
                      <p className="text-2xl font-bold text-green-600">1,391</p>
                    </div>
                    <button className="text-sm text-blue-600 hover:text-blue-500">View All</button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Pending Verifications</p>
                      <p className="text-2xl font-bold text-yellow-600">23</p>
                    </div>
                    <button className="text-sm text-blue-600 hover:text-blue-500">Review</button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Suspended Users</p>
                      <p className="text-2xl font-bold text-red-600">8</p>
                    </div>
                    <button className="text-sm text-blue-600 hover:text-blue-500">Manage</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Recent Activities</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-green-100">
                        <span className="text-sm font-medium text-green-800">✓</span>
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-gray-900">New user registration</p>
                      <p className="text-xs text-gray-500">john.doe@example.com • 5 min ago</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-blue-100">
                        <span className="text-sm font-medium text-blue-800">$</span>
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-gray-900">Payment processed</p>
                      <p className="text-xs text-gray-500">$2,500 project payment • 12 min ago</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-yellow-100">
                        <span className="text-sm font-medium text-yellow-800">!</span>
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-gray-900">Dispute raised</p>
                      <p className="text-xs text-gray-500">Project ID: #12456 • 1 hour ago</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-purple-100">
                        <span className="text-sm font-medium text-purple-800">⭐</span>
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-gray-900">Project completed</p>
                      <p className="text-xs text-gray-500">5-star rating received • 2 hours ago</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <button className="text-sm font-medium text-blue-600 hover:text-blue-500">
                    View all activities →
                  </button>
                </div>
              </div>
            </div>

            {/* System Health */}
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">System Health</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">API Response Time</span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Good (120ms)
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Database Performance</span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Excellent
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Server Uptime</span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      99.9%
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Storage Usage</span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      75% Used
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Active Sessions</span>
                    <span className="text-sm font-medium text-gray-900">1,247</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Financial Overview */}
          <div className="mt-8">
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Financial Overview</h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">$142,850</div>
                    <div className="text-sm text-gray-500">Total Revenue</div>
                    <div className="text-xs text-green-600">+18% vs last month</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">$125,430</div>
                    <div className="text-sm text-gray-500">Freelancer Payments</div>
                    <div className="text-xs text-blue-600">87.8% of revenue</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">$17,420</div>
                    <div className="text-sm text-gray-500">Platform Fees</div>
                    <div className="text-xs text-purple-600">12.2% commission</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">$35,750</div>
                    <div className="text-sm text-gray-500">In Escrow</div>
                    <div className="text-xs text-gray-500">Pending releases</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Admin Actions */}
          <div className="mt-8 bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                <button className="flex flex-col items-center justify-center p-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <span className="text-2xl mb-2">👥</span>
                  Manage Users
                </button>
                <button className="flex flex-col items-center justify-center p-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <span className="text-2xl mb-2">💼</span>
                  View Projects
                </button>
                <button className="flex flex-col items-center justify-center p-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <span className="text-2xl mb-2">⚖️</span>
                  Handle Disputes
                </button>
                <button className="flex flex-col items-center justify-center p-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <span className="text-2xl mb-2">💳</span>
                  Payment Reports
                </button>
                <button className="flex flex-col items-center justify-center p-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <span className="text-2xl mb-2">📊</span>
                  Analytics
                </button>
                <button className="flex flex-col items-center justify-center p-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <span className="text-2xl mb-2">⚙️</span>
                  Settings
                </button>
              </div>
            </div>
          </div>

          {/* Urgent Items */}
          <div className="mt-8 bg-red-50 border border-red-200 rounded-lg">
            <div className="px-6 py-4 border-b border-red-200">
              <h3 className="text-lg font-medium text-red-900 flex items-center">
                <span className="mr-2">🚨</span>
                Items Requiring Immediate Attention
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-red-200">
                  <div>
                    <p className="text-sm font-medium text-gray-900">12 open disputes need resolution</p>
                    <p className="text-xs text-gray-600">Average resolution time: 2.3 days</p>
                  </div>
                  <button className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700">
                    Review Disputes
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-yellow-200">
                  <div>
                    <p className="text-sm font-medium text-gray-900">23 user verifications pending</p>
                    <p className="text-xs text-gray-600">Some waiting over 5 days</p>
                  </div>
                  <button className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-yellow-600 hover:bg-yellow-700">
                    Process Verifications
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-blue-200">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Storage at 75% capacity</p>
                    <p className="text-xs text-gray-600">Consider upgrading soon</p>
                  </div>
                  <button className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                    Manage Storage
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
