import React from 'react';
import { getStatusIcon, getStatusLabel, getStatusStyles } from '../utils/statusHelpers';

interface StatusBadgeProps {
  status: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border ${getStatusStyles(status)}`}>
      {getStatusIcon(status)}
      {getStatusLabel(status)}
    </div>
  );
};
