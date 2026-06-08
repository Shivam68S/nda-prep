import React from 'react';

import Layout from "../components/Layout";

function Dashboard() {
  return (
    <Layout>
      <h2 className="text-3xl font-bold dark:text-white mb-6">
        Student Dashboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
          Attempted Tests
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
          Saved Notes
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
          Performance Stats
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
