const translateStatus = (status: string): string => {
  switch (status.toLowerCase()) {

    case 'completed':
      return 'เสร็จสมบูรณ์';

    case 'success':
      return 'สำเร็จ';

    case 'processing':
      return 'กำลังสะสม';

    case 'pending':
      return 'รอดำเนินการ';

    case 'awaiting_reward':
      return 'รับเงินรางวัล';

    case 'expire_reward':
      return 'รางวัลหมดอายุ';

    case 'failed':
      return 'ไม่สำเร็จ';


    default:
      return status; // คืนค่าเดิมถ้าไม่ตรงกับเงื่อนไขใดๆ
  }
};

export default translateStatus
