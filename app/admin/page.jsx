"use client";
import React, { useState } from "react";
import {
  FaBullhorn,
  FaPencilRuler,
  FaLaptopCode,
  FaBriefcase,
} from "react-icons/fa";
import ProtectedRoute from "../components/ProtectedRoute";
import { useAuth } from "../context/AuthContext";
import Link from "next/link";

const YourTableComponent = ({ title, color }) => (
  <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-200">
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-[#003140] text-white text-left">
          <tr>
            <th className="px-6 py-3 font-semibold tracking-wide">ID</th>
            <th className="px-6 py-3 font-semibold tracking-wide">Title</th>
            <th className="px-6 py-3 font-semibold tracking-wide text-center">
              Status
            </th>
            <th className="px-6 py-3 font-semibold tracking-wide text-center">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          <tr className="hover:bg-gray-50 transition-all">
            <td className="px-6 py-4 text-gray-700 font-medium">1</td>
            <td className="px-6 py-4 text-gray-600">{title} Example</td>
            <td className="px-6 py-4 text-center">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-${color}-100 text-${color}-700`}
              >
                Active
              </span>
            </td>
            <td className="px-6 py-4 text-center flex justify-center gap-3">
              <Link href="/form">
                <button className="bg-[#003140] text-white px-3 py-1.5 rounded-lg text-xs hover:bg-[#004a60] transition shadow-sm cursor-pointer">
                  Edit
                </button>
              </Link>
              <button className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs hover:bg-red-600 transition shadow-sm cursor-pointer">
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

const AdminPage = () => {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState("Digital Marketing");

  const tabs = [
    { name: "Digital Marketing", icon: <FaBullhorn /> },
    { name: "Experience Design", icon: <FaPencilRuler /> },
    { name: "Web & Mobile Apps", icon: <FaLaptopCode /> },
    { name: "Our Work", icon: <FaBriefcase /> },
  ];

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex bg-gray-50">
        {/* Sidebar */}
        <aside className="w-64 bg-[#02485d] shadow-lg flex flex-col">
          <div className="px-6 py-6 border-b border-[#003140]/30">
            <h1 className="text-2xl font-bold text-white">Atk Empire Panel</h1>
          </div>

          <nav className="flex-1 p-4">
            {tabs.map((tab) => (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab.name)}
                className={`flex items-center gap-3 w-full text-left px-4 py-3 rounded-lg mb-2 font-semibold transition-all cursor-pointer ${
                  activeTab === tab.name
                    ? "bg-[#003140] text-white shadow-md"
                    : "text-white/80 hover:bg-[#003140]/70 hover:text-white"
                }`}
              >
                {tab.icon}
                {tab.name}
              </button>
            ))}
          </nav>

          {/* Logout Button - bottom left */}
          <button
            onClick={logout}
            className="self-center mb-6 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-500 transition cursor-pointer text-sm text-white  from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 font-medium text-center me-2 "
          >
            Logout
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-[#003140]">
              {activeTab} Data
            </h2>
            <Link href="/form">
              <button className="bg-[#003140] text-white px-4 py-2 rounded-lg hover:bg-[#013e51] transition cursor-pointer">
                Add New +
              </button>
            </Link>
          </div>

          {/* Conditionally render tables */}
          {activeTab === "Digital Marketing" && (
            <YourTableComponent title="Digital Marketing" color="green" />
          )}
          {activeTab === "Experience Design" && (
            <YourTableComponent title="Experience Design" color="yellow" />
          )}
          {activeTab === "Web & Mobile Apps" && (
            <YourTableComponent title="Web & Mobile Apps" color="blue" />
          )}
          {activeTab === "Our Work" && (
            <YourTableComponent title="Our Work" color="purple" />
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
};

export default AdminPage;
