// MUI Imports
import Typography from '@mui/material/Typography'

// Component Imports
import MainClient from "@/components/dashboard/client/MainClient"

export default function Page() {
  return (
    <>
      <div className="flex items-center gap-2 mbe-6">
        <i className='tabler-users text-2xl' />
        <Typography variant="h4" component="h1">
          ข้อมูลลูกค้า
        </Typography>
      </div>

      <MainClient />
    </>
  )
}
