// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Typography from '@mui/material/Typography'
import LinearProgress from '@mui/material/LinearProgress'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import Avatar from '@mui/material/Avatar'


interface UserInTier {
  id: string
  userId: string
  displayName: string
  pictureUrl?: string
  phoneNumber: string
  currentLevel: number
  status: string
  updatedAt: string
}

interface TierData {
  tier: number
  name: string
  totalUsers: number
  completedUsers: number
  processingUsers: number
  failedUsers: number
  successRate: number
  color: string
  activeUsers: UserInTier[]
}

interface TierPerformanceCardProps {
  data: TierData[]
}

const TierPerformanceCard = ({ data }: TierPerformanceCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processing':
        return 'info'
      case 'completed':
        return 'success'
      case 'failed':
        return 'error'
      default:
        return 'default'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'processing':
        return 'กำลังทำ...'
      case 'completed':
        return 'สำเร็จ'
      case 'failed':
        return 'ล้มเหลว'
      default:
        return status
    }
  }

  const getTierIcon = (tier: number) => {
    switch (tier) {
      case 1:
        return 'tabler-medal'
      case 2:
        return 'tabler-award'
      case 3:
        return 'tabler-crown'
      default:
        return 'tabler-trophy'
    }
  }

  const getTierGradient = (color: string) => {
    // Create a subtle gradient based on tier color
    const colorMap: { [key: string]: string } = {
      '#22c55e': 'linear-gradient(135deg, rgba(34, 197, 94, 0.08) 0%, rgba(34, 197, 94, 0.02) 100%)',
      '#3b82f6': 'linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(59, 130, 246, 0.02) 100%)',
      '#a855f7': 'linear-gradient(135deg, rgba(168, 85, 247, 0.08) 0%, rgba(168, 85, 247, 0.02) 100%)'
    }


    return colorMap[color] || 'transparent'
  }

  return (
    <Card className='shadow-md'>
      <CardHeader
        title='ประสิทธิภาพแต่ละระดับ'
        subheader='สรุปผลการทำมิชชันแต่ละ Tier'
        avatar={
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            }}
          >
            <i className='tabler-trophy text-xl text-white' />
          </Box>
        }
      />
      <CardContent>
        <Box className='space-y-4'>
          {data.map(tier => (
            <Accordion
              key={tier.tier}
              defaultExpanded={tier.tier === 1}
              sx={{
                border: '2px solid',
                borderColor: 'divider',
                borderRadius: 2,
                overflow: 'hidden',
                '&:before': { display: 'none' },
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
                  borderColor: tier.color
                },
                '&.Mui-expanded': {
                  borderColor: tier.color,
                  boxShadow: `0 4px 20px ${tier.color}40`
                }
              }}
            >
              <AccordionSummary
                expandIcon={
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: `${tier.color}20`,
                      color: tier.color,
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <i className='tabler-chevron-down text-lg' />
                  </Box>
                }
                sx={{
                  background: getTierGradient(tier.color),
                  borderBottom: '1px solid',
                  borderBottomColor: 'divider',
                  minHeight: 80,
                  '&:hover': {
                    background: `${tier.color}10`
                  },
                  '& .MuiAccordionSummary-content': {
                    margin: '16px 0'
                  }
                }}
              >
                <Box className='flex flex-col md:flex-row md:items-center md:justify-between w-full mr-4 gap-4'>
                  {/* Tier Name & Badge */}
                  <Box className='flex items-center gap-3 md:gap-4'>
                    <Box
                      sx={{
                        width: { xs: 48, md: 56 },
                        height: { xs: 48, md: 56 },
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: tier.color,
                        boxShadow: `0 4px 12px ${tier.color}40`,
                        flexShrink: 0
                      }}
                    >
                      <i className={`${getTierIcon(tier.tier)} text-2xl md:text-3xl text-white`} />
                    </Box>
                    <Box className='flex-1 min-w-0'>
                      <Typography variant='h6' className='font-bold md:text-xl' sx={{ color: tier.color }}>
                        {tier.name}
                      </Typography>
                      <Box className='flex items-center gap-2 mt-1 flex-wrap'>
                        <Chip
                          label={`อัตราสำเร็จ ${tier.successRate}%`}
                          size='small'
                          variant='outlined'
                          className='font-semibold'
                        />
                        <Typography variant='caption' color='text.secondary' className='whitespace-nowrap'>
                          {tier.totalUsers} รายการ
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  {/* Quick Stats - Hidden on mobile, shown on desktop */}
                  <Box className='hidden md:flex items-center gap-3'>
                    <Box
                      className='text-center px-3 py-2 rounded-lg'
                      sx={{ backgroundColor: 'var(--mui-palette-success-lightOpacity)' }}
                    >
                      <Typography variant='h6' className='font-bold text-success'>
                        {tier.completedUsers}
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        สำเร็จ
                      </Typography>
                    </Box>
                    <Box
                      className='text-center px-3 py-2 rounded-lg'
                      sx={{ backgroundColor: 'var(--mui-palette-info-lightOpacity)' }}
                    >
                      <Typography variant='h6' className='font-bold text-info'>
                        {tier.processingUsers}
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        กำลังทำ
                      </Typography>
                    </Box>
                    <Box
                      className='text-center px-3 py-2 rounded-lg'
                      sx={{ backgroundColor: 'var(--mui-palette-error-lightOpacity)' }}
                    >
                      <Typography variant='h6' className='font-bold text-error'>
                        {tier.failedUsers}
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        ล้มเหลว
                      </Typography>
                    </Box>
                  </Box>

                  {/* Compact Stats for Mobile */}
                  <Box className='flex md:hidden items-center gap-2'>
                    <Chip
                      label={`✓ ${tier.completedUsers}`}
                      size='small'
                      sx={{
                        backgroundColor: 'var(--mui-palette-success-lightOpacity)',
                        color: 'var(--mui-palette-success-main)',
                        fontWeight: 'bold'
                      }}
                    />
                    <Chip
                      label={`⏱ ${tier.processingUsers}`}
                      size='small'
                      sx={{
                        backgroundColor: 'var(--mui-palette-info-lightOpacity)',
                        color: 'var(--mui-palette-info-main)',
                        fontWeight: 'bold'
                      }}
                    />
                    <Chip
                      label={`✗ ${tier.failedUsers}`}
                      size='small'
                      sx={{
                        backgroundColor: 'var(--mui-palette-error-lightOpacity)',
                        color: 'var(--mui-palette-error-main)',
                        fontWeight: 'bold'
                      }}
                    />
                  </Box>
                </Box>
              </AccordionSummary>

              <AccordionDetails
                sx={{
                  backgroundColor: 'background.default',
                  padding: 3
                }}
              >
                {/* Progress Bar */}
                <Box
                  className='mb-4 p-4 rounded-xl'
                  sx={{
                    background: getTierGradient(tier.color),
                    border: '1px solid',
                    borderColor: `${tier.color}30`
                  }}
                >
                  <Box className='flex justify-between items-center mb-3'>
                    <Box className='flex items-center gap-2'>
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          backgroundColor: tier.color
                        }}
                      />
                      <Typography variant='body2' className='font-semibold'>
                        อัตราความสำเร็จโดยรวม
                      </Typography>
                    </Box>
                    <Chip
                      label={`${tier.successRate}%`}
                      size='small'
                      sx={{
                        backgroundColor: tier.color,
                        color: 'white',
                        fontWeight: 'bold'
                      }}
                    />
                  </Box>
                  <LinearProgress
                    variant='determinate'
                    value={tier.successRate}
                    sx={{
                      height: 10,
                      borderRadius: 2,
                      backgroundColor: 'rgba(0,0,0,0.08)',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: tier.color,
                        borderRadius: 2,
                        background: `linear-gradient(90deg, ${tier.color} 0%, ${tier.color}dd 100%)`
                      }
                    }}
                  />
                </Box>

                {/* Active Users List */}
                <Box>
                  <Box className='flex items-center justify-between mb-3'>
                    <Box className='flex items-center gap-2'>
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          borderRadius: 1,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: `${tier.color}20`,
                          color: tier.color
                        }}
                      >
                        <i className='tabler-users text-lg' />
                      </Box>
                      <Typography variant='body1' className='font-bold'>
                        ผู้ใช้ที่กำลัง Active
                      </Typography>
                    </Box>
                    <Chip
                      label={`${tier.activeUsers.length} คน`}
                      size='small'
                      variant='outlined'
                      sx={{ borderColor: tier.color, color: tier.color }}
                    />
                  </Box>

                  {tier.activeUsers.length === 0 ? (
                    <Box
                      className='text-center py-12 rounded-xl'
                      sx={{
                        backgroundColor: 'action.hover',
                        border: '2px dashed',
                        borderColor: 'divider'
                      }}
                    >
                      <i className='tabler-user-off text-6xl' style={{ color: 'var(--mui-palette-text-disabled)' }} />
                      <Typography variant='body2' color='text.secondary' className='mt-2'>
                        ไม่มีผู้ใช้ที่กำลัง Active ในขณะนี้
                      </Typography>
                    </Box>
                  ) : (
                    <Box className='space-y-2'>
                      {tier.activeUsers.map(user => (
                        <Box
                          key={user.id}
                          className='flex items-start gap-3 p-3 rounded-lg transition-all hover:shadow-md'
                          sx={{
                            border: '1px solid',
                            borderColor: 'divider',
                            backgroundColor: 'background.paper',
                            '&:hover': {
                              borderColor: tier.color,
                              backgroundColor: 'action.hover'
                            }
                          }}
                        >
                          {/* Avatar with badge */}
                          <Box sx={{ position: 'relative', flexShrink: 0 }}>
                            <Avatar
                              src={user.pictureUrl}
                              alt={user.displayName}
                              sx={{
                                width: { xs: 36, md: 40 },
                                height: { xs: 36, md: 40 },
                                border: '2px solid',
                                borderColor: tier.color
                              }}
                            >
                              {user.displayName.charAt(0)}
                            </Avatar>
                            <Box
                              sx={{
                                position: 'absolute',
                                bottom: -2,
                                right: -2,
                                width: 18,
                                height: 18,
                                borderRadius: '50%',
                                backgroundColor: tier.color,
                                border: '2px solid',
                                borderColor: 'background.paper',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '9px',
                                fontWeight: 'bold',
                                color: 'white'
                              }}
                            >
                              {user.currentLevel}
                            </Box>
                          </Box>

                          {/* User Info */}
                          <Box className='flex-1 min-w-0'>
                            <Box className='flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-2'>
                              <Typography variant='body2' className='font-semibold truncate'>
                                {user.displayName}
                              </Typography>
                              <Typography variant='caption' color='text.secondary' className='truncate'>
                                {user.phoneNumber}
                              </Typography>
                            </Box>

                            <Box className='flex items-center gap-2 flex-wrap'>
                              <Chip
                                label={`Level ${user.currentLevel}`}
                                size='small'
                                variant='outlined'
                                sx={{ borderColor: tier.color, color: tier.color }}
                              />
                              <Chip
                                label={getStatusLabel(user.status)}
                                size='small'
                                color={getStatusColor(user.status) as any}
                                variant='outlined'
                              />
                              <Typography variant='caption' color='text.secondary' className='flex items-center gap-1 whitespace-nowrap'>
                                <i className='tabler-clock text-xs' />
                                {user.updatedAt}
                              </Typography>
                            </Box>
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  )}
                </Box>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </CardContent>
    </Card>
  )
}

export default TierPerformanceCard
