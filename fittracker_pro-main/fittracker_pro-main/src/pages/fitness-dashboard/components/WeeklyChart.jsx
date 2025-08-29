import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const WeeklyChart = ({ data, title, color = 'primary', isExpanded, onToggleExpand }) => {
  const getColorValue = (colorType) => {
    const colors = {
      primary: '#2563EB',
      success: '#059669',
      warning: '#D97706',
      accent: '#F59E0B'
    };
    return colors?.[colorType] || colors?.primary;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-elevated">
          <p className="text-sm font-medium text-foreground">{label}</p>
          <p className="text-sm text-muted-foreground">
            Steps: <span className="font-medium text-foreground">{payload?.[0]?.value?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-xl shadow-card border border-border">
      <div className="flex items-center justify-between p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <button
          onClick={onToggleExpand}
          className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-smooth"
        >
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={16} 
            className="text-muted-foreground" 
          />
        </button>
      </div>
      <div className={`transition-all duration-300 ${isExpanded ? 'h-80' : 'h-48'}`}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 20,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
            <XAxis 
              dataKey="day" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6B7280' }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6B7280' }}
              tickFormatter={(value) => `${(value / 1000)?.toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="steps"
              stroke={getColorValue(color)}
              strokeWidth={3}
              dot={{ fill: getColorValue(color), strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: getColorValue(color), strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WeeklyChart;