'use client'

// MUI Imports
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'

// Component Imports
import StatsCard from '@/components/dashboard/home/StatsCard'
import TierPerformanceCard from '@/components/dashboard/home/TierPerformanceCard'
import RecentActivitiesFeed from '@/components/dashboard/home/RecentActivitiesFeed'
import PendingRewardsCard from '@/components/dashboard/home/PendingRewardsCard'

// Action/Hook Imports
import { useDashboardStats } from '@/actions/useDashboardStats'
import { useDashboardTiers } from '@/actions/useDashboardTiers'
import { useDashboardActivities } from '@/actions/useDashboardActivities'
import { useDashboardRewards } from '@/actions/useDashboardRewards'

export default function Dashboard() {
  // Fetch dashboard stats from API
  const { data: statsData, isLoading: isLoadingStats, error: statsError } = useDashboardStats()
  const { data: tiersData, isLoading: isLoadingTiers, error: tiersError } = useDashboardTiers()
  const { data: activitiesData, isLoading: isLoadingActivities, error: activitiesError } = useDashboardActivities({ limit: 20 })
  const { data: rewardsData, isLoading: isLoadingRewards, error: rewardsError } = useDashboardRewards()

  return (
    <Box>
      {/* Header */}
      <Box className='flex items-center justify-between mb-6'>
        <Box className='flex items-center gap-3'>
          <i className='tabler-dashboard text-6xl' />
          <Box>
            <Typography variant='h4' component='h1' className='font-normal leading-none'>
              แดชบอร์ด
            </Typography>
            <Typography variant='body2' color='text.secondary'>
              สรุปภาพรวมระบบ Retirement Lottery
            </Typography>
          </Box>
        </Box>

        {/* Date/Time or Filters can be added here */}
        <Typography variant='body2' color='text.secondary'>
          {new Date().toLocaleDateString('th-TH', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </Typography>
      </Box>

      {/* KPI Stats Cards */}
      <Grid container spacing={3} className='mb-6'>
        {isLoadingStats ? (

          // Loading state
          Array.from({ length: 4 }).map((_, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Box className='h-32 rounded-lg animate-pulse' sx={{ backgroundColor: 'action.hover' }} />
            </Grid>
          ))
        ) : statsError ? (

          // Error state
          <Grid item xs={12}>
            <Box className='p-4 rounded-lg text-center' sx={{ backgroundColor: 'error.lightOpacity' }}>
              <Typography variant='body2' color='error'>
                เกิดข้อผิดพลาดในการโหลดข้อมูล: {statsError.message}
              </Typography>
            </Box>
          </Grid>
        ) : (

          // Success state - show data
          statsData?.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <StatsCard {...stat} />
            </Grid>
          ))
        )}
      </Grid>

      {/* Tier Performance */}
      <Box className='mb-6'>
        {isLoadingTiers ? (

          // Loading state
          <Box className='h-64 rounded-lg animate-pulse' sx={{ backgroundColor: 'action.hover' }} />
        ) : tiersError ? (

          // Error state
          <Box className='p-4 rounded-lg text-center' sx={{ backgroundColor: 'error.lightOpacity' }}>
            <Typography variant='body2' color='error'>
              เกิดข้อผิดพลาดในการโหลดข้อมูล Tier: {tiersError.message}
            </Typography>
          </Box>
        ) : (

          // Success state
          <TierPerformanceCard data={tiersData || []} />
        )}
      </Box>

      {/* Pending Rewards */}
      <Box className='mb-6'>
        {isLoadingRewards ? (

          // Loading state
          <Box className='h-64 rounded-lg animate-pulse' sx={{ backgroundColor: 'action.hover' }} />
        ) : rewardsError ? (

          // Error state
          <Box className='p-4 rounded-lg text-center' sx={{ backgroundColor: 'error.lightOpacity' }}>
            <Typography variant='body2' color='error'>
              เกิดข้อผิดพลาดในการโหลดข้อมูลรางวัล: {rewardsError.message}
            </Typography>
          </Box>
        ) : (

          // Success state
          <PendingRewardsCard
            summary={rewardsData?.summary || { pending: 0, approved: 0, rejected: 0, total: 0, totalPaid: 0 }}
            pendingList={rewardsData?.data || []}
          />
        )}
      </Box>

      {/* Recent Activities */}
      <Box className='mb-6'>
        {isLoadingActivities ? (

          // Loading state
          <Box className='h-96 rounded-lg animate-pulse' sx={{ backgroundColor: 'action.hover' }} />
        ) : activitiesError ? (

          // Error state
          <Box className='p-4 rounded-lg text-center' sx={{ backgroundColor: 'error.lightOpacity' }}>
            <Typography variant='body2' color='error'>
              เกิดข้อผิดพลาดในการโหลดข้อมูลกิจกรรม: {activitiesError.message}
            </Typography>
          </Box>
        ) : (

          // Success state
          <RecentActivitiesFeed activities={activitiesData || []} />
        )}
      </Box>
    </Box>
  )
}
