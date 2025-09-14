import React from "react";

export default function Home() {
  return (
      <div className="h-screen w-screen flex flex-col items-center justify-start bg-gray-900 text-white px-6 pt-24">
  {/* Hero Section */}
  <div className="text-center max-w-4xl">
    <h1 className="text-5xl font-bold text-[#007BFF] mb-4">
      Welcome to Osto Billing
    </h1>
    <p className="text-lg text-gray-300 mb-8">
      A modern subscription and billing management platform for Osto.one’s
      cybersecurity services. Manage subscriptions, billing, payments, and invoices—all in one place.
    </p>
    <div className="flex justify-center gap-4 flex-wrap">
      <button className="bg-[#007BFF] hover:bg-blue-600 text-white px-6 py-3 rounded font-semibold">
        Get Started
      </button>
      <button className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded font-semibold">
        Learn More
      </button>
    </div>
  </div>


      {/* Features Section */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl">
        {/* Feature 1 */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-md flex flex-col items-center text-center">
          <div className="text-4xl mb-3 text-[#007BFF]">☁️</div>
          <h3 className="text-xl font-bold mb-2">Cloud Security</h3>
          <p className="text-gray-300">
            Protect your cloud infrastructure with real-time monitoring, automated alerts, and advanced threat detection.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-md flex flex-col items-center text-center">
          <div className="text-4xl mb-3 text-[#007BFF]">💻</div>
          <h3 className="text-xl font-bold mb-2">Endpoint Security</h3>
          <p className="text-gray-300">
            Secure all endpoints, track usage, and manage device access to ensure compliance across your organization.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-md flex flex-col items-center text-center">
          <div className="text-4xl mb-3 text-[#007BFF]">📡</div>
          <h3 className="text-xl font-bold mb-2">Network Security</h3>
          <p className="text-gray-300">
            Monitor and defend your network traffic, detect anomalies, and protect sensitive data from cyber threats.
          </p>
        </div>

        {/* Feature 4 */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-md flex flex-col items-center text-center">
          <div className="text-4xl mb-3 text-[#007BFF]">📜</div>
          <h3 className="text-xl font-bold mb-2">Compliance</h3>
          <p className="text-gray-300">
            Ensure regulatory compliance with detailed audit logs, reporting, and automated policy enforcement.
          </p>
        </div>

        {/* Feature 5 */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-md flex flex-col items-center text-center">
          <div className="text-4xl mb-3 text-[#007BFF]">🛡️</div>
          <h3 className="text-xl font-bold mb-2">VAPT</h3>
          <p className="text-gray-300">
            Vulnerability Assessment & Penetration Testing to identify weaknesses and secure your applications.
          </p>
        </div>

        {/* Feature 6 */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-md flex flex-col items-center text-center">
          <div className="text-4xl mb-3 text-[#007BFF]">💳</div>
          <h3 className="text-xl font-bold mb-2">Billing Management</h3>
          <p className="text-gray-300">
            Manage subscriptions, invoices, and payments efficiently with automated workflows and detailed dashboards.
          </p>
        </div>
      </div>
    </div>
  );
}
