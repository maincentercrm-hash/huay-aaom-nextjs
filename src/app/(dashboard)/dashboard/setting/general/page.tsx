// MUI Imports
import Typography from '@mui/material/Typography'


// Component Imports
import MainSetting from "@/components/dashboard/setting/mainSetting"

export default function Page() {
  return (
    <>

      <div className="flex items-center gap-2 mbe-6">
        <i className='tabler-settings text-2xl' />
        <Typography variant="h4" component="h1">
          ตั้งค่าพื้นฐาน
        </Typography>
      </div>

      <MainSetting />
    </>
  )
}
