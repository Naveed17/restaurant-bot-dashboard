import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, Server, Cpu, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import Select, { SingleValue } from 'react-select';

interface CostData {
  period: string;
  aiTokens: number;
  server: number;
  total: number;
}

interface CostDataByRange {
  costData: CostData[];
  aiCost: number;
  serverCost: number;
  totalCost: number;
  costPerOrder: number;
}

interface TokenUsageByModule {
  name: string;
  value: number;
  color: string;
  cost: number;
}

interface ModuleBreakdown {
  module: string;
  tokens: number;
  cost: number;
  percentage: number;
}

interface DailyTokenUsage {
  day: string;
  input: number;
  output: number;
}

interface CostMetric {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

interface SelectOption {
  value: string;
  label: string;
}

const CostTracking = () => {
  const [timeRange, setTimeRange] = useState<string>('month');

  // Dynamic data based on time range
  const getCostDataByRange = (): CostDataByRange => {
    if (timeRange === 'week') {
      return {
        costData: [
          { period: 'Mon', aiTokens: 8, server: 17, total: 25 },
          { period: 'Tue', aiTokens: 12, server: 17, total: 29 },
          { period: 'Wed', aiTokens: 9, server: 17, total: 26 },
          { period: 'Thu', aiTokens: 15, server: 17, total: 32 },
          { period: 'Fri', aiTokens: 18, server: 17, total: 35 },
          { period: 'Sat', aiTokens: 22, server: 17, total: 39 },
          { period: 'Sun', aiTokens: 13, server: 17, total: 30 },
        ],
        aiCost: 67.50,
        serverCost: 120.00,
        totalCost: 187.50,
        costPerOrder: 0.65
      };
    } else if (timeRange === 'month') {
      return {
        costData: [
          { period: 'Jan', aiTokens: 45, server: 120, total: 165 },
          { period: 'Feb', aiTokens: 52, server: 120, total: 172 },
          { period: 'Mar', aiTokens: 48, server: 120, total: 168 },
          { period: 'Apr', aiTokens: 61, server: 120, total: 181 },
          { period: 'May', aiTokens: 58, server: 120, total: 178 },
          { period: 'Jun', aiTokens: 67, server: 120, total: 187 },
        ],
        aiCost: 67.50,
        serverCost: 120.00,
        totalCost: 187.50,
        costPerOrder: 0.65
      };
    } else {
      return {
        costData: [
          { period: '2021', aiTokens: 420, server: 1440, total: 1860 },
          { period: '2022', aiTokens: 580, server: 1440, total: 2020 },
          { period: '2023', aiTokens: 720, server: 1440, total: 2160 },
          { period: '2024', aiTokens: 810, server: 1440, total: 2250 },
        ],
        aiCost: 810.00,
        serverCost: 1440.00,
        totalCost: 2250.00,
        costPerOrder: 0.58
      };
    }
  };

  const currentCostData = getCostDataByRange();
  const monthlyCosts = currentCostData.costData;

  const tokenUsageByModule: TokenUsageByModule[] = [
    { name: 'Customer Queries', value: 45, color: '#f97316', cost: 30.25 },
    { name: 'Analytics', value: 25, color: '#06b6d4', cost: 16.88 },
    { name: 'Menu Updates', value: 20, color: '#10b981', cost: 13.50 },
    { name: 'Other', value: 10, color: '#8b5cf6', cost: 6.75 },
  ];

  const moduleBreakdown: ModuleBreakdown[] = [
    { module: 'Customer Queries', tokens: 450000, cost: 30.25, percentage: 45 },
    { module: 'Analytics Generation', tokens: 250000, cost: 16.88, percentage: 25 },
    { module: 'Menu Updates', tokens: 200000, cost: 13.50, percentage: 20 },
    { module: 'Settings & Admin', tokens: 100000, cost: 6.75, percentage: 10 },
  ];

  const dailyTokenUsage: DailyTokenUsage[] = [
    { day: 'Mon', input: 1200, output: 2400 },
    { day: 'Tue', input: 1400, output: 2800 },
    { day: 'Wed', input: 1100, output: 2200 },
    { day: 'Thu', input: 1600, output: 3200 },
    { day: 'Fri', input: 1800, output: 3600 },
    { day: 'Sat', input: 2000, output: 4000 },
    { day: 'Sun', input: 1300, output: 2600 },
  ];

  const costMetrics: CostMetric[] = [
    {
      title: 'AI Token Costs',
      value: `$${currentCostData.aiCost.toFixed(2)}`,
      change: timeRange === 'week' ? '+15%' : timeRange === 'month' ? '+15%' : '+25%',
      trend: 'up',
      icon: Cpu,
      color: 'from-purple-500 to-indigo-500'
    },
    {
      title: 'Server Costs',
      value: `$${currentCostData.serverCost.toFixed(2)}`,
      change: '0%',
      trend: 'neutral',
      icon: Server,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: `Total ${timeRange === 'week' ? 'Weekly' : timeRange === 'month' ? 'Monthly' : 'Yearly'} Cost`,
      value: `$${currentCostData.totalCost.toFixed(2)}`,
      change: timeRange === 'week' ? '+5%' : timeRange === 'month' ? '+5%' : '+18%',
      trend: 'up',
      icon: DollarSign,
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Cost per Order',
      value: `$${currentCostData.costPerOrder.toFixed(2)}`,
      change: timeRange === 'week' ? '-8%' : timeRange === 'month' ? '-8%' : '-12%',
      trend: 'down',
      icon: TrendingDown,
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Cost Tracking
          </h1>
          <p className="text-gray-600 mt-1">Monitor AI usage costs and infrastructure expenses</p>
        </div>
        <Select<SelectOption>
          value={{ value: timeRange, label: timeRange === 'week' ? 'This Week' : timeRange === 'month' ? 'This Month' : 'This Year' }}
          onChange={(option: SingleValue<SelectOption>) => option && setTimeRange(option.value)}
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

      {/* Cost Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {costMetrics.map((metric, index) => {
          const Icon = metric.icon;
          const TrendIcon = metric.trend === 'up' ? TrendingUp : metric.trend === 'down' ? TrendingDown : AlertTriangle;
          return (
            <div key={index} className="group relative bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${metric.color} shadow-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                  metric.trend === 'up' ? 'bg-red-100 text-red-700' : 
                  metric.trend === 'down' ? 'bg-green-100 text-green-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  <TrendIcon className="h-3 w-3" />
                  <span>{metric.change}</span>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-600">{metric.title}</h3>
                <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
                <p className="text-xs text-gray-500 mt-1">from last {timeRange === 'week' ? 'week' : timeRange === 'month' ? 'month' : 'year'}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Cost Alert */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-2xl p-6">
        <div className="flex items-center">
          <AlertTriangle className="h-6 w-6 text-orange-500 mr-3" />
          <div>
            <h3 className="text-lg font-semibold text-orange-900">Cost Alert</h3>
            <p className="text-orange-700 mt-1">AI token usage increased by 15% this month. Customer Queries module consuming 45% of total tokens.</p>
          </div>
        </div>
      </div>

      {/* Module Cost Breakdown */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Cost Breakdown by Module</h3>
          <p className="text-gray-600 text-sm mt-1">Token usage and costs attributed by feature</p>
        </div>
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Module</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Tokens Used</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Cost</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Usage %</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {moduleBreakdown.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50/50 transition-colors duration-200">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className={`w-3 h-3 rounded-full mr-3`} style={{ backgroundColor: tokenUsageByModule[index]?.color }}></div>
                      <span className="text-sm font-medium text-gray-900">{item.module}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.tokens.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-green-600">${item.cost}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className="h-2 rounded-full" 
                          style={{ 
                            width: `${item.percentage}%`,
                            backgroundColor: tokenUsageByModule[index]?.color
                          }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500">{item.percentage}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`flex items-center ${
                      index === 0 ? 'text-red-600' : index === 1 ? 'text-yellow-600' : 'text-green-600'
                    }`}>
                      {index === 0 ? <TrendingUp className="h-4 w-4 mr-1" /> :
                       index === 1 ? <AlertTriangle className="h-4 w-4 mr-1" /> :
                       <TrendingDown className="h-4 w-4 mr-1" />}
                      <span className="text-xs font-medium">
                        {index === 0 ? '+18%' : index === 1 ? '+5%' : '-2%'}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {moduleBreakdown.map((item, index) => (
            <div key={index} className="bg-gray-50/50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-3`} style={{ backgroundColor: tokenUsageByModule[index]?.color }}></div>
                  <p className="font-medium text-gray-900">{item.module}</p>
                </div>
                <div className={`flex items-center ${
                  index === 0 ? 'text-red-600' : index === 1 ? 'text-yellow-600' : 'text-green-600'
                }`}>
                  {index === 0 ? <TrendingUp className="h-4 w-4 mr-1" /> :
                   index === 1 ? <AlertTriangle className="h-4 w-4 mr-1" /> :
                   <TrendingDown className="h-4 w-4 mr-1" />}
                  <span className="text-xs font-medium">
                    {index === 0 ? '+18%' : index === 1 ? '+5%' : '-2%'}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Tokens Used</p>
                  <p className="text-sm font-medium text-gray-900">{item.tokens.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Cost</p>
                  <p className="text-sm font-semibold text-green-600">${item.cost}</p>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Usage</p>
                  <span className="text-xs text-gray-500">{item.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full" 
                    style={{ 
                      width: `${item.percentage}%`,
                      backgroundColor: tokenUsageByModule[index]?.color
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Monthly Cost Trend */}
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">{timeRange === 'week' ? 'Weekly' : timeRange === 'month' ? 'Monthly' : 'Yearly'} Cost Breakdown</h3>
            <div className="flex space-x-4 text-sm">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                <span className="text-gray-600">AI Tokens</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-cyan-500 rounded-full mr-2"></div>
                <span className="text-gray-600">Server</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyCosts} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="period" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip 
                formatter={(value) => [`$${value}`, '']}
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: 'none', 
                  borderRadius: '12px', 
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' 
                }} 
              />
              <Bar dataKey="aiTokens" stackId="a" fill="#8b5cf6" name="AI Tokens" radius={[0, 0, 0, 0]} />
              <Bar dataKey="server" stackId="a" fill="#06b6d4" name="Server" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Token Usage by Module */}
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Token Usage by Module</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={tokenUsageByModule}
                cx="50%"
                cy="50%"
                outerRadius={100}
                innerRadius={60}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
                labelLine={false}
              >
                {tokenUsageByModule.map((entry, index) => (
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
      </div>

      {/* Daily Token Usage */}
      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Daily Token Usage (Input vs Output)</h3>
          <div className="flex space-x-4 text-sm">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
              <span className="text-gray-600">Input Tokens</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-cyan-500 rounded-full mr-2"></div>
              <span className="text-gray-600">Output Tokens</span>
            </div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={dailyTokenUsage} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: 'none', 
                borderRadius: '12px', 
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' 
              }} 
            />
            <Bar dataKey="input" fill="#f97316" name="Input Tokens" radius={[4, 4, 0, 0]} />
            <Bar dataKey="output" fill="#06b6d4" name="Output Tokens" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Cost Details Table */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Detailed Cost Breakdown</h3>
          <p className="text-gray-600 text-sm mt-1">Itemized costs for current billing period</p>
        </div>
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Service</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Usage</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Rate</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Cost</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="hover:bg-gray-50/50 transition-colors duration-200">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-2 h-8 bg-gradient-to-b from-purple-400 to-indigo-500 rounded-full mr-3"></div>
                    <span className="text-sm font-medium text-gray-900">GPT-4 Input Tokens</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">450,000 tokens</td>
                <td className="px-6 py-4 text-sm text-gray-600">$0.03/1K tokens</td>
                <td className="px-6 py-4 text-sm font-semibold text-green-600">$13.50</td>
                <td className="px-6 py-4">
                  <div className="flex items-center text-red-600">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span className="text-xs font-medium">+12%</span>
                  </div>
                </td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors duration-200">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-2 h-8 bg-gradient-to-b from-blue-400 to-cyan-500 rounded-full mr-3"></div>
                    <span className="text-sm font-medium text-gray-900">GPT-4 Output Tokens</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">900,000 tokens</td>
                <td className="px-6 py-4 text-sm text-gray-600">$0.06/1K tokens</td>
                <td className="px-6 py-4 text-sm font-semibold text-green-600">$54.00</td>
                <td className="px-6 py-4">
                  <div className="flex items-center text-red-600">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span className="text-xs font-medium">+18%</span>
                  </div>
                </td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors duration-200">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-2 h-8 bg-gradient-to-b from-green-400 to-emerald-500 rounded-full mr-3"></div>
                    <span className="text-sm font-medium text-gray-900">Server Hosting</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">1 instance</td>
                <td className="px-6 py-4 text-sm text-gray-600">$120/month</td>
                <td className="px-6 py-4 text-sm font-semibold text-green-600">$120.00</td>
                <td className="px-6 py-4">
                  <div className="flex items-center text-gray-600">
                    <AlertTriangle className="h-4 w-4 mr-1" />
                    <span className="text-xs font-medium">0%</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          <div className="bg-gray-50/50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gradient-to-b from-purple-400 to-indigo-500 rounded-full mr-3"></div>
                <p className="font-medium text-gray-900">GPT-4 Input Tokens</p>
              </div>
              <div className="flex items-center text-red-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span className="text-xs font-medium">+12%</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Usage</p>
                <p className="text-sm font-medium text-gray-900">450,000 tokens</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Rate</p>
                <p className="text-sm text-gray-600">$0.03/1K tokens</p>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-xs text-gray-500 uppercase tracking-wider">Cost</p>
              <p className="text-lg font-semibold text-green-600">$13.50</p>
            </div>
          </div>
          
          <div className="bg-gray-50/50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gradient-to-b from-blue-400 to-cyan-500 rounded-full mr-3"></div>
                <p className="font-medium text-gray-900">GPT-4 Output Tokens</p>
              </div>
              <div className="flex items-center text-red-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span className="text-xs font-medium">+18%</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Usage</p>
                <p className="text-sm font-medium text-gray-900">900,000 tokens</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Rate</p>
                <p className="text-sm text-gray-600">$0.06/1K tokens</p>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-xs text-gray-500 uppercase tracking-wider">Cost</p>
              <p className="text-lg font-semibold text-green-600">$54.00</p>
            </div>
          </div>
          
          <div className="bg-gray-50/50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gradient-to-b from-green-400 to-emerald-500 rounded-full mr-3"></div>
                <p className="font-medium text-gray-900">Server Hosting</p>
              </div>
              <div className="flex items-center text-gray-600">
                <AlertTriangle className="h-4 w-4 mr-1" />
                <span className="text-xs font-medium">0%</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Usage</p>
                <p className="text-sm font-medium text-gray-900">1 instance</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Rate</p>
                <p className="text-sm text-gray-600">$120/month</p>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-xs text-gray-500 uppercase tracking-wider">Cost</p>
              <p className="text-lg font-semibold text-green-600">$120.00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CostTracking;