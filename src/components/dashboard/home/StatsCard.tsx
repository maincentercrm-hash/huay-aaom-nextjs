// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'

interface StatsCardProps {
  title: string
  value: string | number
  icon: string
  trend?: {
    value: number
    label: string
  }
  color?: 'primary' | 'success' | 'error' | 'warning' | 'info'
}

const StatsCard = ({ title, value, icon, trend, color = 'primary' }: StatsCardProps) => {
  const trendColor = trend && trend.value > 0 ? 'success' : trend && trend.value < 0 ? 'error' : 'default'
  const trendIcon = trend && trend.value > 0 ? '↑' : trend && trend.value < 0 ? '↓' : ''

  return (
    <Card className='shadow-md'>
      <CardContent>
        <Box className='flex items-start justify-between'>
          <Box>
            <Typography color='text.secondary' className='mb-1'>
              {title}
            </Typography>
            <Typography variant='h4' className='font-semibold mb-2'>
              {value.toLocaleString('th-TH')}
            </Typography>

            {trend && (
              <Chip
                label={`${trendIcon} ${trend.value > 0 ? '+' : ''}${trend.value}% ${trend.label}`}
                color={trendColor}
                size='small'
                variant='tonal'
              />
            )}
          </Box>

          <Box
            className={`flex items-center justify-center rounded-lg p-3`}
            sx={{
              backgroundColor: `var(--mui-palette-${color}-lightOpacity)`,
              color: `var(--mui-palette-${color}-main)`
            }}
          >
            <i className={`${icon} text-3xl`} />
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}

export default StatsCard
