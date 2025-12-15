import React, { useEffect, useState, useCallback } from 'react';

interface TimerProps {
  expireDate: string;
  onExpire: () => void;
}

const MissionTimer: React.FC<TimerProps> = ({ expireDate, onExpire }) => {
  const [timeLeft, setTimeLeft] = useState<number>(() => {
    const now = new Date();
    const expire = new Date(expireDate);


    return expire.getTime() - now.getTime();
  });

  const calculateTimeLeft = useCallback(() => {
    const now = new Date();
    const expire = new Date(expireDate);
    const diff = expire.getTime() - now.getTime();


    return diff > 0 ? diff : 0;
  }, [expireDate]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      const remainingTime = calculateTimeLeft();

      setTimeLeft(remainingTime);

      if (remainingTime <= 0) {
        clearInterval(intervalId);
        onExpire();
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [calculateTimeLeft, onExpire]);

  // Updated function to format the remaining time
  const formatTime = (time: number) => {
    const seconds = Math.floor(time / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    const remainingHours = hours % 24;
    const remainingMinutes = minutes % 60;
    const remainingSeconds = seconds % 60;

    const parts = [];

    if (days > 0) parts.push(`${days} วัน`);
    if (remainingHours > 0 || days > 0) parts.push(`${remainingHours} ชั่วโมง`);
    if (remainingMinutes > 0 || remainingHours > 0 || days > 0) parts.push(`${remainingMinutes} นาที`);
    parts.push(`${remainingSeconds} วินาที`);

    return parts.join(' ');
  };

  return <span className='text-right'>เหลือเวลา : {timeLeft > 0 ? formatTime(timeLeft) : 'หมดเวลา'}</span>;
};

export default MissionTimer;
