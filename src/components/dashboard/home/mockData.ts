/**
 * Mock Data สำหรับ Dashboard Components
 * จำลองข้อมูลจาก Models ตาม model_data.md
 */

// KPI Stats Cards
export const mockStatsData = [
  {
    title: 'ผู้ใช้ทั้งหมด',
    value: 1234,
    icon: 'tabler-users',
    color: 'primary' as const,
    trend: {
      value: 12,
      label: 'จากเดือนที่แล้ว'
    }
  },
  {
    title: 'มิชชันกำลังทำ',
    value: 456,
    icon: 'tabler-rocket',
    color: 'info' as const,
    trend: {
      value: 8,
      label: 'จากสัปดาห์ที่แล้ว'
    }
  },
  {
    title: 'สำเร็จแล้ว',
    value: 789,
    icon: 'tabler-circle-check',
    color: 'success' as const,
    trend: {
      value: 15,
      label: 'จากสัปดาห์ที่แล้ว'
    }
  },
  {
    title: 'รางวัลรอแจก',
    value: 45,
    icon: 'tabler-gift',
    color: 'warning' as const,
    trend: {
      value: -5,
      label: 'จากเมื่อวาน'
    }
  }
]

// Tier Performance Data
export const mockTierPerformanceData = [
  {
    tier: 1,
    name: 'TIER 1',
    totalUsers: 900,
    completedUsers: 702,
    processingUsers: 150,
    failedUsers: 48,
    successRate: 78,
    color: '#22c55e', // green
    activeUsers: [
      {
        id: '1',
        userId: 'U1234567890',
        displayName: 'สมชาย ใจดี',
        pictureUrl: 'https://i.pravatar.cc/150?img=12',
        phoneNumber: '089-123-4567',
        currentLevel: 3,
        status: 'processing',
        updatedAt: '5 นาทีที่แล้ว'
      },
      {
        id: '2',
        userId: 'U0987654321',
        displayName: 'สมหญิง รักสวย',
        pictureUrl: 'https://i.pravatar.cc/150?img=23',
        phoneNumber: '081-987-6543',
        currentLevel: 2,
        status: 'processing',
        updatedAt: '12 นาทีที่แล้ว'
      },
      {
        id: '3',
        userId: 'U1122334455',
        displayName: 'วิชัย มั่นคง',
        pictureUrl: 'https://i.pravatar.cc/150?img=33',
        phoneNumber: '092-345-6789',
        currentLevel: 4,
        status: 'processing',
        updatedAt: '25 นาทีที่แล้ว'
      },
      {
        id: '4',
        userId: 'U5566778899',
        displayName: 'มาลี สวยงาม',
        pictureUrl: 'https://i.pravatar.cc/150?img=44',
        phoneNumber: '086-789-0123',
        currentLevel: 1,
        status: 'processing',
        updatedAt: '1 ชั่วโมงที่แล้ว'
      }
    ]
  },
  {
    tier: 2,
    name: 'TIER 2',
    totalUsers: 400,
    completedUsers: 284,
    processingUsers: 80,
    failedUsers: 36,
    successRate: 71,
    color: '#3b82f6', // blue
    activeUsers: [
      {
        id: '5',
        userId: 'U2233445566',
        displayName: 'ประยุทธ์ ชนะเลิศ',
        pictureUrl: 'https://i.pravatar.cc/150?img=55',
        phoneNumber: '095-234-5678',
        currentLevel: 2,
        status: 'processing',
        updatedAt: '8 นาทีที่แล้ว'
      },
      {
        id: '6',
        userId: 'U6677889900',
        displayName: 'วารี น้ำใส',
        pictureUrl: 'https://i.pravatar.cc/150?img=26',
        phoneNumber: '088-456-7890',
        currentLevel: 3,
        status: 'processing',
        updatedAt: '18 นาทีที่แล้ว'
      },
      {
        id: '7',
        userId: 'U3344556677',
        displayName: 'สุรชัย ดีมาก',
        pictureUrl: 'https://i.pravatar.cc/150?img=67',
        phoneNumber: '091-567-8901',
        currentLevel: 1,
        status: 'processing',
        updatedAt: '42 นาทีที่แล้ว'
      }
    ]
  },
  {
    tier: 3,
    name: 'TIER 3',
    totalUsers: 165,
    completedUsers: 122,
    processingUsers: 28,
    failedUsers: 15,
    successRate: 74,
    color: '#a855f7', // purple
    activeUsers: [
      {
        id: '8',
        userId: 'U7788990011',
        displayName: 'ธนากร เศรษฐี',
        pictureUrl: 'https://i.pravatar.cc/150?img=8',
        phoneNumber: '087-678-9012',
        currentLevel: 2,
        status: 'processing',
        updatedAt: '15 นาทีที่แล้ว'
      },
      {
        id: '9',
        userId: 'U4455667788',
        displayName: 'นิภา สุขสันต์',
        pictureUrl: 'https://i.pravatar.cc/150?img=29',
        phoneNumber: '093-789-0123',
        currentLevel: 1,
        status: 'processing',
        updatedAt: '32 นาทีที่แล้ว'
      }
    ]
  }
]
