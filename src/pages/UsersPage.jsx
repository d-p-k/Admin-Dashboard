// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { UserCheck, UserPlus, UsersIcon, UserX } from "lucide-react";

import { Header } from "../components/common/Header";
import { StatCard } from "../components/common/StatCard";
import { UsersTable } from "../components/users/UsersTable";
import { UserGrowthChart } from "../components/users/UserGrowthChart";
import { UserActivityHeatmap } from "../components/users/UserActivityHeatmap";
import { UserDemographicsChart } from "../components/users/UserDemographicsChart";

export const UsersPage = () => {
  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Users" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8 xl:px-20">
        {/* STATS */}
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <StatCard
            name="Total Users"
            icon={UsersIcon}
            value="1,52,845"
            color="#6366F1"
          />
          <StatCard
            name="New Users Today"
            icon={UserPlus}
            value="245"
            color="#10B981"
          />
          <StatCard
            name="Active Users"
            icon={UserCheck}
            value="98,578"
            color="#F59E0B"
          />
          <StatCard
            name="Conversion Rate"
            icon={UserX}
            value="12.5%"
            color="#EF4444"
          />
        </motion.div>

        {/* TABLE */}
        <UsersTable />

        {/* CHARTS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <UserGrowthChart />
          <UserActivityHeatmap />
          <UserDemographicsChart />
        </div>
      </main>
    </div>
  );
};
