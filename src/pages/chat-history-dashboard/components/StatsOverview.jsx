import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsOverview = ({ stats }) => {
  const statCards = [
    {
      title: 'Total Conversations',
      value: stats?.totalConversations,
      icon: 'MessageSquare',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      title: 'This Week',
      value: stats?.thisWeek,
      icon: 'Calendar',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      title: 'Total Messages',
      value: stats?.totalMessages,
      icon: 'MessageCircle',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    },
    {
      title: 'Avg. Duration',
      value: stats?.avgDuration,
      icon: 'Clock',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statCards?.map((stat, index) => (
        <div
          key={index}
          className={`bg-card border ${stat?.borderColor} rounded-lg p-6 hover:shadow-md transition-shadow duration-normal`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">
                {stat?.title}
              </p>
              <p className="text-2xl font-semibold text-foreground">
                {stat?.value}
              </p>
            </div>
            <div className={`${stat?.bgColor} ${stat?.color} p-3 rounded-lg`}>
              <Icon name={stat?.icon} size={20} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsOverview;