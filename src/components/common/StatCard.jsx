import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export const StatCard = ({
  title,
  marathiTitle,
  value,
  change,
  isPositive = true,
  icon: Icon,
  color = 'indigo',
  subtext,
  onClick
}) => {
  const colorMap = {
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
    rose: 'bg-rose-50 text-rose-600 border-rose-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
  };

  const Card = onClick ? 'button' : 'div';

  return (
    <Card
      onClick={onClick}
      type={onClick ? 'button' : undefined}
      className={`group glass-card rounded-3xl p-5 hover-lift relative overflow-hidden ${
        onClick ? 'w-full text-left cursor-pointer hover:border-indigo-300/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500' : ''
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-bold tracking-wide uppercase text-slate-400 mb-0.5">{title}</p>
          {marathiTitle && <p className="text-xs font-semibold text-slate-600 mb-1">{marathiTitle}</p>}
          <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-1">{value}</h3>
        </div>
        {Icon && (
          <div className={`p-3 rounded-2xl border transition-transform duration-200 group-hover:scale-110 ${colorMap[color] || colorMap.indigo}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {(change || subtext) && (
        <div className="mt-3 flex items-center gap-2 text-xs">
          {change && (
            <span
              className={`inline-flex items-center font-bold ${
                isPositive ? 'text-emerald-600' : 'text-rose-600'
              }`}
            >
              {isPositive ? (
                <TrendingUp className="w-3.5 h-3.5 mr-0.5" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5 mr-0.5" />
              )}
              {change}
            </span>
          )}
          {subtext && <span className="text-slate-500">{subtext}</span>}
        </div>
      )}
    </Card>
  );
};

