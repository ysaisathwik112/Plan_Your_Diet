import { Target, TrendingDown, TrendingUp, Activity } from 'lucide-react';

interface GoalBadgeProps {
  goal: string;
  className?: string;
}

export default function GoalBadge({ goal, className = '' }: GoalBadgeProps) {
  const goalConfig = {
    weight_loss: {
      icon: TrendingDown,
      label: 'Weight Loss',
      color: 'from-red-500 to-pink-500',
      bgColor: 'from-red-50 to-pink-50',
      textColor: 'text-red-700'
    },
    weight_gain: {
      icon: TrendingUp,
      label: 'Weight Gain',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50',
      textColor: 'text-green-700'
    },
    maintenance: {
      icon: Target,
      label: 'Maintain Weight',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50',
      textColor: 'text-blue-700'
    },
    muscle_gain: {
      icon: Activity,
      label: 'Muscle Gain',
      color: 'from-purple-500 to-indigo-500',
      bgColor: 'from-purple-50 to-indigo-50',
      textColor: 'text-purple-700'
    }
  };

  const config = goalConfig[goal as keyof typeof goalConfig] || goalConfig.maintenance;
  const Icon = config.icon;

  return (
    <div className={`inline-flex items-center px-3 py-1.5 rounded-full bg-gradient-to-r ${config.bgColor} ${className}`}>
      <Icon className={`w-4 h-4 mr-2 ${config.textColor}`} />
      <span className={`text-sm font-medium ${config.textColor}`}>
        {config.label}
      </span>
    </div>
  );
}
