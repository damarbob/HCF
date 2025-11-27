// src/features/dashboard/DashboardPage.tsx
import React from "react";

const DashboardPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Welcome Back, Admin!</h1>
        <p className="text-gray-600">
          Here is your daily overview. You can manage your posts and settings from the sidebar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Total Posts", value: "1,234", color: "bg-blue-500" },
          { title: "Active Users", value: "567", color: "bg-green-500" },
          { title: "New Comments", value: "89", color: "bg-purple-500" },
        ].map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex items-center">
            <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center text-white font-bold mr-4`}>
              {stat.title.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
