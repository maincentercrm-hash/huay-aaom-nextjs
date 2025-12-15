'use client'

import React from 'react';

interface GetDateTimeOnlyProps {
  date: Date | string;
  showTime?: boolean;
  locale?: string;
}

/**
 * Component สำหรับแสดงวันที่และเวลาในรูปแบบที่อ่านง่าย
 * @param date วันที่ที่ต้องการแสดง (Date object หรือ string)
 * @param showTime แสดงเวลาด้วยหรือไม่ (default: true)
 * @param locale ภาษาที่ต้องการแสดง (default: 'th-TH')
 */
const GetDateTimeOnly: React.FC<GetDateTimeOnlyProps> = ({
  date,
  showTime = true,
  locale = 'th-TH'
}) => {
  // แปลงข้อมูลเป็น Date object
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  // ตรวจสอบว่าเป็น valid date หรือไม่
  if (!dateObj || isNaN(dateObj.getTime())) {
    return <span>-</span>;
  }

  try {
    // กำหนดตัวเลือกการแสดงผล
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };

    if (showTime) {
      options.hour = '2-digit';
      options.minute = '2-digit';
      options.second = '2-digit';
    }

    // แปลงเป็นรูปแบบที่ต้องการ
    const formattedDate = dateObj.toLocaleDateString(locale, options);

    return <span>{formattedDate}</span>;
  } catch (error) {
    console.error('Error formatting date:', error);

    return <span>-</span>;
  }
};

export default GetDateTimeOnly;