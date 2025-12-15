import React, { useEffect, useState, useCallback } from 'react';

interface RewardExpirationTimerProps {
  expireDate: string;
  onExpire: () => void;
}

const RewardExpirationTimer: React.FC<RewardExpirationTimerProps> = ({ expireDate, onExpire }) => {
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

  const formatTime = (time: number) => {
    const seconds = Math.floor(time / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);

    if (hours > 0) return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`;

    return `${seconds}s`;
  };

  return (
    <div className="text-sm text-white mr-2 mb-2">
      {timeLeft > 0 ? `หมดเวลากดรับใน : ${formatTime(timeLeft)}` : 'หมดเวลารับรางวัล'}
    </div>
  );
};

export default RewardExpirationTimer;
