import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import axios from "../api/axios";
import Sidebar from "../components/Sidebar";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const [stats, setStats] = useState({
    totalParties: 0,
    totalCategories: 0,
    partiesByState: [],
  });

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        console.log("Dashboard Response:", res.data);

        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-8">
        <div className="bg-white rounded-2xl shadow-md p-6 min-h-[85vh]">
          {isHome && (
            <>
              <h1 className="text-3xl font-bold mb-8 text-gray-800">
                📊 Dashboard Overview
              </h1>

              {/* Stat Cards */}
              <div className="grid md:grid-cols-2 gap-6">
                <StatCard
                  title="Total Categories"
                  value={stats.totalCategories}
                  icon="📂"
                  color="bg-blue-500"
                />

                <StatCard
                  title="Total Parties"
                  value={stats.totalParties}
                  icon="🏢"
                  color="bg-green-500"
                />
              </div>

              {/* Parties by State Chart */}
              <div className="mt-12">
                <h2 className="text-xl font-semibold mb-6 text-gray-700">
                  📍 Parties by State
                </h2>

                {stats.partiesByState.length === 0 ? (
                  <p className="text-gray-500">
                    No state data available.
                  </p>
                ) : (
                  <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={stats.partiesByState}>
                        <XAxis dataKey="_id" />
                        <YAxis />
                        <Tooltip />
                        <Bar
                          dataKey="count"
                          fill="#3B82F6"
                          radius={[6, 6, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            </>
          )}

          <Outlet />
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color }) => {
  return (
    <div className="bg-gray-50 rounded-xl p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm">{title}</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-1">
            {value}
          </h2>
        </div>

        <div
          className={`w-12 h-12 flex items-center justify-center text-white rounded-lg ${color}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
