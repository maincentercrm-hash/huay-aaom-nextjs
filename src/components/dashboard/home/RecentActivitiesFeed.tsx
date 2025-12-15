// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Avatar from '@mui/material/Avatar'
import Chip from '@mui/material/Chip'

interface ActivityUser {
  userId: string
  displayName: string
  pictureUrl?: string
}

interface ActivityMetadata {
  rewardAmount?: number
  missionDetail?: string
  missionId?: string
  callbackTime?: string
}

interface Activity {
  id: string
  type: string
  title: string
  description: string
  timestamp: string
  status?: string
  user: ActivityUser
  metadata: ActivityMetadata
}

interface RecentActivitiesFeedProps {
  activities: Activity[]
  maxItems?: number
}

const RecentActivitiesFeed = ({ activities, maxItems = 10 }: RecentActivitiesFeedProps) => {
  // Parse tier from missionDetail (e.g., "Tier 1 Complete...")
  const parseTier = (missionDetail?: string): number | null => {
    if (!missionDetail) return null
    const match = missionDetail.match(/Tier\s+(\d+)/i)


    return match ? parseInt(match[1], 10) : null
  }

  const displayActivities = activities.slice(0, maxItems)

  return (
    <Card className='shadow-md'>
      <CardHeader
        title='กิจกรรมล่าสุด'
        subheader={`${displayActivities.length} กิจกรรมล่าสุด`}
        avatar={<i className='tabler-activity text-2xl' />}
        action={
          <Chip label='สด' color='error' size='small' className='animate-pulse' />
        }
      />
      <CardContent>
        {displayActivities.length === 0 ? (
          <Box className='text-center py-8'>
            <i className='tabler-mood-empty text-6xl' style={{ color: 'var(--mui-palette-text-secondary)' }} />
            <Typography variant='body2' color='text.secondary' className='mt-2'>
              ยังไม่มีกิจกรรม
            </Typography>
          </Box>
        ) : (
          <Box className='space-y-2'>
            {displayActivities.map((activity, index) => {
              const tier = parseTier(activity.metadata.missionDetail)

              return (
                <Box
                  key={activity.id}
                  className='flex items-center gap-3 p-2 rounded-lg border transition-all hover:shadow-sm'
                  sx={{
                    borderColor: 'divider',
                    backgroundColor: 'background.paper',
                    animation: index === 0 ? 'fadeIn 0.3s ease-in' : 'none',
                    '&:hover': {
                      backgroundColor: 'action.hover'
                    },
                    '@keyframes fadeIn': {
                      from: { opacity: 0, transform: 'translateY(-10px)' },
                      to: { opacity: 1, transform: 'translateY(0)' }
                    }
                  }}
                >
                  {/* User Avatar */}
                  <Avatar
                    src={activity.user.pictureUrl}
                    alt={activity.user.displayName}
                    sx={{
                      width: 32,
                      height: 32
                    }}
                  >
                    {activity.user.displayName.charAt(0)}
                  </Avatar>

                  {/* Activity Info - Single Line */}
                  <Box className='flex items-center gap-2 flex-1 min-w-0' sx={{ flexWrap: 'nowrap', overflow: 'hidden' }}>
                    <Typography variant='body2' className='font-semibold' noWrap>
                      {activity.user.displayName}
                    </Typography>
                    <Typography variant='body2' color='text.secondary' noWrap>
                      {activity.description}
                    </Typography>
                    {tier && (
                      <Chip label={`Tier ${tier}`} size='small' variant='outlined' sx={{ flexShrink: 0 }} />
                    )}
                    {activity.metadata.rewardAmount && (
                      <Chip
                        label={`${activity.metadata.rewardAmount.toLocaleString('th-TH')} ฿`}
                        size='small'
                        variant='outlined'
                        sx={{ flexShrink: 0 }}
                      />
                    )}
                    <Typography variant='caption' color='text.secondary' sx={{ flexShrink: 0 }}>
                      • {activity.timestamp}
                    </Typography>
                  </Box>
                </Box>
              )
            })}
          </Box>
        )}

        {activities.length > maxItems && (
          <Box className='text-center mt-3'>
            <Typography variant='caption' color='text.secondary'>
              แสดง {maxItems} จาก {activities.length} กิจกรรม
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  )
}

export default RecentActivitiesFeed
