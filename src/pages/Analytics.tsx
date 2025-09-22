import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, ShoppingCart, DollarSign, Users, Repeat, Star, Clock, Calendar } from 'lucide-react';
import Select, { SingleValue } from 'react-select';

interface SalesData {
  name: string;
  orders: number;
  revenue: number;
}

interface DataByRange {
  salesData: SalesData[];
  totalOrders: number;
  totalRevenue: number;
  avgOrderValue: number;
  retention: number;
  retentionWeek: number;
}

interface Dish {
  name: string;
  orders: number;
  revenue: number;
}

interface Customer {
  name: string;
  totalSpend: number;
  orders: number;
}

interface CustomerData {
  name: string;
  value: number;
  color: string;
}

interface OrderSize {
  items: string;
  orders: number;
}

interface OrderHeatmap {
  hour: string;
  Mon: number;
  Tue: number;
  Wed: number;
  Thu: number;
  Fri: number;
  Sat: number;
  Sun: number;
}

interface GrowthData {
  month: string;
  orders: number;
  revenue: number;
}

interface Metric {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

interface SelectOption {
  value: string;
  label: string;
}

const Analytics = () => {
  const [dateRange, setDateRange] = useState<string>('week');

  // Dynamic data based on date range
  const getDataByRange = (): DataByRange => {
    if (dateRange === 'week') {
      return {
        salesData: [
          { name: 'Mon', orders: 24, revenue: 480 },
          { name: 'Tue', orders: 32, revenue: 640 },
          { name: 'Wed', orders: 28, revenue: 560 },
          { name: 'Thu', orders: 45, revenue: 900 },
          { name: 'Fri', orders: 52, revenue: 1040 },
          { name: 'Sat', orders: 68, revenue: 1360 },
          { name: 'Sun', orders: 41, revenue: 820 },
        ],
        totalOrders: 290,
        totalRevenue: 5800,
        avgOrderValue: 20,
        retention: 65,
        retentionWeek: 42
      };
    } else if (dateRange === 'month') {
      return {
        salesData: [
          { name: 'Week 1', orders: 180, revenue: 3600 },
          { name: 'Week 2', orders: 220, revenue: 4400 },
          { name: 'Week 3', orders: 290, revenue: 5800 },
          { name: 'Week 4', orders: 310, revenue: 6200 },
        ],
        totalOrders: 1000,
        totalRevenue: 20000,
        avgOrderValue: 20,
        retention: 68,
        retentionWeek: 45
      };
    } else {
      return {
        salesData: [
          { name: 'Jan', orders: 800, revenue: 16000 },
          { name: 'Feb', orders: 920, revenue: 18400 },
          { name: 'Mar', orders: 1000, revenue: 20000 },
          { name: 'Apr', orders: 1150, revenue: 23000 },
          { name: 'May', orders: 1280, revenue: 25600 },
          { name: 'Jun', orders: 1400, revenue: 28000 },
        ],
        totalOrders: 6550,
        totalRevenue: 131000,
        avgOrderValue: 20,
        retention: 72,
        retentionWeek: 48
      };
    }
  };

  const currentData = getDataByRange();
  const salesData = currentData.salesData;

  const topDishes: Dish[] = [
    { name: 'Margherita Pizza', orders: 156, revenue: 2340 },
    { name: 'Caesar Salad', orders: 134, revenue: 1608 },
    { name: 'Chicken Burger', orders: 98, revenue: 1470 },
    { name: 'Pasta Carbonara', orders: 87, revenue: 1305 },
  ];

  const customerData: CustomerData[] = [
    { name: 'New', value: 35, color: '#f97316' },
    { name: 'Returning', value: 65, color: '#06b6d4' },
  ];

  const topCustomers: Customer[] = [
    { name: 'Sarah Johnson', totalSpend: 1250, orders: 28 },
    { name: 'Mike Chen', totalSpend: 980, orders: 22 },
    { name: 'Emma Davis', totalSpend: 875, orders: 19 },
    { name: 'Alex Rodriguez', totalSpend: 720, orders: 16 },
  ];

  const orderSizeData: OrderSize[] = [
    { items: '1-2', orders: 45 },
    { items: '3-4', orders: 78 },
    { items: '5-6', orders: 52 },
    { items: '7+', orders: 25 },
  ];

  const orderHeatmapData: OrderHeatmap[] = [
    { hour: '9AM', Mon: 5, Tue: 8, Wed: 12, Thu: 15, Fri: 20, Sat: 25, Sun: 18 },
    { hour: '12PM', Mon: 25, Tue: 30, Wed: 35, Thu: 40, Fri: 45, Sat: 50, Sun: 42 },
    { hour: '6PM', Mon: 35, Tue: 40, Wed: 45, Thu: 50, Fri: 60, Sat: 65, Sun: 55 },
    { hour: '9PM', Mon: 20, Tue: 25, Wed: 30, Thu: 35, Fri: 45, Sat: 50, Sun: 40 },
  ];

  const growthData: GrowthData[] = [
    { month: 'Jan', orders: 450, revenue: 9000 },
    { month: 'Feb', orders: 520, revenue: 10400 },
    { month: 'Mar', orders: 580, revenue: 11600 },
    { month: 'Apr', orders: 650, revenue: 13000 },
    { month: 'May', orders: 720, revenue: 14400 },
    { month: 'Jun', orders: 800, revenue: 16000 },
  ];

  const lowPerformingDishes: Dish[] = [
    { name: 'Quinoa Salad', orders: 8, revenue: 96 },
    { name: 'Vegan Wrap', orders: 12, revenue: 144 },
    { name: 'Fish Tacos', orders: 15, revenue: 225 },
  ];

  const metrics: Metric[] = [
    {
      title: 'Total Orders',
      value: currentData.totalOrders.toLocaleString(),
      change: dateRange === 'week' ? '+12%' : dateRange === 'month' ? '+15%' : '+18%',
      trend: 'up',
      icon: ShoppingCart,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Revenue',
      value: `$${currentData.totalRevenue.toLocaleString()}`,
      change: dateRange === 'week' ? '+8%' : dateRange === 'month' ? '+12%' : '+22%',
      trend: 'up',
      icon: DollarSign,
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Avg Order Value',
      value: `$${currentData.avgOrderValue}`,
      change: dateRange === 'week' ? '-3%' : dateRange === 'month' ? '+2%' : '+5%',
      trend: dateRange === 'week' ? 'down' : 'up',
      icon: TrendingUp,
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Customer Retention',
      value: `${currentData.retention}%`,
      change: dateRange === 'week' ? '+5%' : dateRange === 'month' ? '+8%' : '+12%',
      trend: 'up',
      icon: Repeat,
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: '7-Day Retention',
      value: `${currentData.retentionWeek}%`,
      change: dateRange === 'week' ? '+3%' : dateRange === 'month' ? '+6%' : '+10%',
      trend: 'up',
      icon: Calendar,
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Analytics Dashboard
          </h1>
          <p className="text-gray-600 mt-1">Track your restaurant's performance and insights</p>
        </div>
        <Select<SelectOption>
          value={{ value: dateRange, label: dateRange === 'week' ? 'This Week' : dateRange === 'month' ? 'This Month' : 'This Year' }}
          onChange={(option: SingleValue<SelectOption>) => option && setDateRange(option.value)}
          options={[
            { value: 'week', label: 'This Week' },
            { value: 'month', label: 'This Month' },
            { value: 'year', label: 'This Year' }
          ]}
          className="w-40"
          styles={{
            control: (base) => ({
              ...base,
              borderRadius: '12px',
              border: '1px solid #e5e7eb',
              boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
              '&:hover': { borderColor: '#f97316' },
              '&:focus-within': { borderColor: '#f97316', boxShadow: '0 0 0 2px rgba(249, 115, 22, 0.2)' }
            })
          }}
        />
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown;
          return (
            <div key={index} className="group relative bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${metric.color} shadow-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                  metric.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  <TrendIcon className="h-3 w-3" />
                  <span>{metric.change}</span>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-600">{metric.title}</h3>
                <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
                <p className="text-xs text-gray-500 mt-1">from last {dateRange === 'week' ? 'week' : dateRange === 'month' ? 'month' : 'year'}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Sales Trend */}
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Sales & Revenue Trends</h3>
            <div className="flex space-x-4 text-sm">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                <span className="text-gray-600">Orders</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-cyan-500 rounded-full mr-2"></div>
                <span className="text-gray-600">Revenue</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: 'none', 
                  borderRadius: '12px', 
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' 
                }} 
              />
              <Bar dataKey="orders" fill="#f97316" radius={[4, 4, 0, 0]} />
              <Bar dataKey="revenue" fill="#06b6d4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Customer Distribution */}
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">New vs Returning Customers</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={customerData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                innerRadius={60}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
                labelLine={false}
              >
                {customerData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: 'none', 
                  borderRadius: '12px', 
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' 
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Order Size Distribution */}
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Order Size Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={orderSizeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="items" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: 'none', 
                  borderRadius: '12px', 
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' 
                }} 
              />
              <Bar dataKey="orders" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Business Growth */}
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Business Growth Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: 'none', 
                  borderRadius: '12px', 
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' 
                }} 
              />
              <Area type="monotone" dataKey="orders" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
              <Area type="monotone" dataKey="revenue" stackId="2" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Customer Insights Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Top Customers */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Most Valuable Customers</h3>
            <p className="text-gray-600 text-sm mt-1">Top customers by total spend</p>
          </div>
          <div className="p-6">
            {topCustomers.map((customer, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-semibold text-sm mr-4">
                    {customer.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{customer.name}</p>
                    <p className="text-sm text-gray-500">{customer.orders} orders</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600">${customer.totalSpend}</p>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 mr-1" />
                    <span className="text-sm text-gray-500">VIP</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Performing Dishes */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Low Performing Dishes</h3>
            <p className="text-gray-600 text-sm mt-1">Items that need attention</p>
          </div>
          <div className="p-6">
            {lowPerformingDishes.map((dish, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                <div>
                  <p className="font-medium text-gray-900">{dish.name}</p>
                  <p className="text-sm text-gray-500">{dish.orders} orders this month</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-red-600">${dish.revenue}</p>
                  <div className="w-16 bg-gray-200 rounded-full h-2 mt-1">
                    <div 
                      className="bg-red-500 h-2 rounded-full" 
                      style={{ width: `${(dish.orders / 50) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Best Selling Dishes */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Best Selling Dishes</h3>
          <p className="text-gray-600 text-sm mt-1">Top performing items with profitability</p>
        </div>
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Dish</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Orders</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Revenue</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Profit Margin</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {topDishes.map((dish, index) => (
                <tr key={index} className="hover:bg-gray-50/50 transition-colors duration-200">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className={`w-2 h-8 rounded-full mr-3 ${
                        index === 0 ? 'bg-gradient-to-b from-yellow-400 to-orange-500' :
                        index === 1 ? 'bg-gradient-to-b from-gray-300 to-gray-400' :
                        index === 2 ? 'bg-gradient-to-b from-orange-400 to-red-500' :
                        'bg-gradient-to-b from-blue-400 to-purple-500'
                      }`}></div>
                      <span className="text-sm font-medium text-gray-900">{dish.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 font-medium">{dish.orders}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-green-600">${dish.revenue}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      index < 2 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {index < 2 ? 'High' : 'Medium'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full" 
                          style={{ width: `${(dish.orders / 156) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500">{Math.round((dish.orders / 156) * 100)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {topDishes.map((dish, index) => (
            <div key={index} className="bg-gray-50/50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-3 ${
                    index === 0 ? 'bg-gradient-to-b from-yellow-400 to-orange-500' :
                    index === 1 ? 'bg-gradient-to-b from-gray-300 to-gray-400' :
                    index === 2 ? 'bg-gradient-to-b from-orange-400 to-red-500' :
                    'bg-gradient-to-b from-blue-400 to-purple-500'
                  }`}></div>
                  <p className="font-medium text-gray-900">{dish.name}</p>
                </div>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  index < 2 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {index < 2 ? 'High' : 'Medium'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Orders</p>
                  <p className="text-sm font-medium text-gray-900">{dish.orders}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Revenue</p>
                  <p className="text-sm font-semibold text-green-600">${dish.revenue}</p>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Performance</p>
                  <span className="text-xs text-gray-500">{Math.round((dish.orders / 156) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full" 
                    style={{ width: `${(dish.orders / 156) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;