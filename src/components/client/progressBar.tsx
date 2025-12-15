import React from 'react';

import formatNumber from '../global/functions/formatNumber';

interface ProgressBarProps {
  current: number;
  total: number;
  barColor?: string;
  backgroundColor?: string;
  height?: number;
  borderRadius?: number;
  textColor?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  current,
  total,
  barColor = '#40E0D0', // สีฟ้าอมเขียวตามภาพ
  textColor = '#000000',
  backgroundColor = '#E0E0E0', // สีเทาอ่อนสำหรับพื้นหลัง
  height = 6, // ความสูงของ progress bar
  borderRadius = 6, // ความโค้งของมุม

}) => {
  const percentage = (current / total) * 100;



  return (
    <div className="w-full flex items-center relative">
      <div
        className="flex-grow"
        style={{
          backgroundColor: backgroundColor,
          height: `${height}px`,
          borderRadius: `${borderRadius}px`,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            backgroundColor: barColor,
            height: '100%',
            borderRadius: `${borderRadius}px`,
            transition: 'width 0.5s ease-in-out',
          }}
        />
      </div>
      <span className="text-[12px] font-bold absolute right-[5px]" style={{ color: `${textColor}` }}>
        {formatNumber(current)}/{formatNumber(total)}
      </span>
    </div>
  );
};

export default ProgressBar;
