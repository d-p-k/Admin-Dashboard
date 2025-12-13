// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { CreditCard, HandCoins, ShoppingCart, TrendingUp } from "lucide-react";

import { Header } from "../components/common/Header";
import { StatCard } from "../components/common/StatCard";
import { SalesOverviewChart } from "../components/sales/SalesOverviewChart";
import { DailySalesTrend } from "../components/sales/DailySalesTrend";
import { SalesByCategoryChart } from "../components/sales/SalesByCategoryChart";

const salesStats = {
  totalRevenue: "₹ 12,34,567",
  averageOrderValue: "₹ 78.90",
  conversionRate: "3.45%",
  salesGrowth: "12.3%",
};

export const SalesPage = () => {
  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Sales" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8 xl:px-20">
        {/* SALES STATS */}
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <StatCard
            name="Total Revenue"
            icon={HandCoins}
            value={salesStats.totalRevenue}
            color="#6366F1"
          />
          <StatCard
            name="Avarage Order Value"
            icon={ShoppingCart}
            value={salesStats.averageOrderValue}
            color="#10B981"
          />
          <StatCard
            name="Conversion Rate"
            icon={TrendingUp}
            value={salesStats.conversionRate}
            color="#F59E0B"
          />
          <StatCard
            name="Sales Growth"
            icon={CreditCard}
            value={salesStats.salesGrowth}
            color="#EF4444"
          />
        </motion.div>

        <SalesOverviewChart />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
          <SalesByCategoryChart />
          <DailySalesTrend />
        </div>
      </main>
    </div>
  );
};
