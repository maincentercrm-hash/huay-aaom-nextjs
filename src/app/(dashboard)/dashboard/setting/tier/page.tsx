import Typography from "@mui/material/Typography";

import TierSetting from "@/components/dashboard/setting/tierSetting";


export default function Page() {
  return (
    <>


      <div className="flex items-center gap-2 mbe-6">
        <i className='tabler-layers-subtract text-2xl' />
        <Typography variant="h4" component="h1">
          ตั้งค่า Tier Config
        </Typography>
      </div>
      <TierSetting />
    </>
  )
}
