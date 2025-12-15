// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Avatar from '@mui/material/Avatar'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'

interface RewardSummary {
  pending: number
  approved: number
  rejected: number
  total: number
  totalPaid: number
}

interface PendingReward {
  logId: string
  userId: string
  displayName: string
  phoneNumber: string
  pictureUrl?: string
  tier?: number
  level?: number
  rewardAmount: number
  createdAt: string
  missionDetail?: string
}

interface PendingRewardsCardProps {
  summary: RewardSummary
  pendingList: PendingReward[]
}

const PendingRewardsCard = ({ summary, pendingList }: PendingRewardsCardProps) => {
  return (
    <Card className='shadow-md'>
      <CardHeader
        title='การจัดการรางวัล'
        subheader='สรุปสถานะรางวัลและรายการรอการอนุมัติ'
        avatar={
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
            }}
          >
            <i className='tabler-gift text-xl text-white' />
          </Box>
        }
      />
      <CardContent>
        {/* Summary Stats */}
        <Box className='grid grid-cols-1 md:grid-cols-4 gap-4 mb-6'>
          {/* Pending */}
          <Box
            className='p-4 rounded-lg'
            sx={{
              backgroundColor: 'warning.lightOpacity'
            }}
          >
            <Box className='flex items-center justify-between mb-2'>
              <Typography variant='body2' color='text.secondary'>
                รอการอนุมัติ
              </Typography>
              <Box
                className='flex items-center justify-center rounded-lg'
                sx={{
                  width: 54,
                  height: 54,
                  backgroundColor: 'warning.main',
                  color: 'white'
                }}
              >
                <i className='tabler-clock text-3xl' />
              </Box>
            </Box>
            <Typography variant='h4' className='font-semibold' color='warning.main'>
              {summary.pending}
            </Typography>
          </Box>

          {/* Approved */}
          <Box
            className='p-4 rounded-lg'
            sx={{
              backgroundColor: 'success.lightOpacity'
            }}
          >
            <Box className='flex items-center justify-between mb-2'>
              <Typography variant='body2' color='text.secondary'>
                อนุมัติแล้ว
              </Typography>
              <Box
                className='flex items-center justify-center rounded-lg'
                sx={{
                  width: 54,
                  height: 54,
                  backgroundColor: 'success.main',
                  color: 'white'
                }}
              >
                <i className='tabler-check text-3xl' />
              </Box>
            </Box>
            <Typography variant='h4' className='font-semibold' color='success.main'>
              {summary.approved}
            </Typography>
          </Box>

          {/* Rejected */}
          <Box
            className='p-4 rounded-lg'
            sx={{
              backgroundColor: 'error.lightOpacity'
            }}
          >
            <Box className='flex items-center justify-between mb-2'>
              <Typography variant='body2' color='text.secondary'>
                ปฏิเสธ
              </Typography>
              <Box
                className='flex items-center justify-center rounded-lg'
                sx={{
                  width: 54,
                  height: 54,
                  backgroundColor: 'error.main',
                  color: 'white'
                }}
              >
                <i className='tabler-x text-3xl' />
              </Box>
            </Box>
            <Typography variant='h4' className='font-semibold' color='error.main'>
              {summary.rejected}
            </Typography>
          </Box>

          {/* Total Paid */}
          <Box
            className='p-4 rounded-lg'
            sx={{
              backgroundColor: 'primary.lightOpacity'
            }}
          >
            <Box className='flex items-center justify-between mb-2'>
              <Typography variant='body2' color='text.secondary'>
                จ่ายแล้ว (฿)
              </Typography>
              <Box
                className='flex items-center justify-center rounded-lg'
                sx={{
                  width: 54,
                  height: 54,
                  backgroundColor: 'primary.main',
                  color: 'white'
                }}
              >
                <i className='tabler-coins text-3xl' />
              </Box>
            </Box>
            <Typography variant='h4' className='font-semibold' color='primary.main'>
              {summary.totalPaid >= 1000
                ? `${(summary.totalPaid / 1000).toFixed(1)}K`
                : summary.totalPaid.toLocaleString('th-TH')}
            </Typography>
          </Box>
        </Box>

        <Divider className='my-4' />

        {/* Pending Rewards List */}
        <Box>
          <Box className='flex items-center justify-between mb-3'>
            <Typography variant='h6' className='font-semibold'>
              รายการรอการอนุมัติ
            </Typography>
            <Chip
              label={`${pendingList.length} รายการ`}
              size='small'
              variant='outlined'
              color='warning'
            />
          </Box>

          {pendingList.length === 0 ? (
            <Box
              className='text-center py-8 rounded-lg'
              sx={{
                backgroundColor: 'action.hover',
                border: '1px dashed',
                borderColor: 'divider'
              }}
            >
              <i className='tabler-checks text-6xl' style={{ color: 'var(--mui-palette-text-disabled)' }} />
              <Typography variant='body2' color='text.secondary' className='mt-2'>
                ไม่มีรายการรอการอนุมัติ
              </Typography>
            </Box>
          ) : (
            <Box className='space-y-2'>
              {pendingList.map(reward => (
                <Box
                  key={reward.logId}
                  className='flex items-center gap-3 p-2 rounded-lg border transition-all hover:shadow-sm'
                  sx={{
                    borderColor: 'divider',
                    backgroundColor: 'background.paper',
                    '&:hover': {
                      backgroundColor: 'action.hover',
                      borderColor: 'warning.main'
                    }
                  }}
                >
                  {/* User Avatar */}
                  <Avatar
                    src={reward.pictureUrl}
                    alt={reward.displayName}
                    sx={{
                      width: 32,
                      height: 32
                    }}
                  >
                    {reward.displayName.charAt(0)}
                  </Avatar>

                  {/* Reward Info - Single Line */}
                  <Box
                    className='flex items-center gap-2 flex-1 min-w-0'
                    sx={{ flexWrap: 'nowrap', overflow: 'hidden' }}
                  >
                    <Typography variant='body2' className='font-semibold' noWrap>
                      {reward.displayName}
                    </Typography>
                    <Typography variant='caption' color='text.secondary' noWrap>
                      {reward.phoneNumber}
                    </Typography>
                    {reward.tier && (
                      <Chip label={`Tier ${reward.tier}`} size='small' variant='outlined' sx={{ flexShrink: 0 }} />
                    )}
                    {reward.level && (
                      <Chip
                        label={`Level ${reward.level}`}
                        size='small'
                        variant='outlined'
                        sx={{ flexShrink: 0 }}
                      />
                    )}
                    <Chip
                      label={`${reward.rewardAmount.toLocaleString('th-TH')} ฿`}
                      size='small'
                      color='warning'
                      variant='tonal'
                      sx={{ flexShrink: 0 }}
                    />
                    <Typography variant='caption' color='text.secondary' sx={{ flexShrink: 0 }}>
                      • {reward.createdAt}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  )
}

export default PendingRewardsCard
