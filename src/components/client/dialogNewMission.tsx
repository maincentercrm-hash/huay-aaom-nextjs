'use client'

import Image from 'next/image'

import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import IconButton from '@mui/material/IconButton'
import CloseIcon from '@mui/icons-material/Close'
import Button from '@mui/material/Button'

import type { Config } from '@/types/administrator/configTypes'

type PropsDialogsNewMission = {
  config: Config | null
  open: boolean;
  onClose: () => void;
  onCreateMission: () => void;
  isLoading: boolean;
}

const DialogsNewMission = ({ config, open, onClose, onCreateMission, isLoading }: PropsDialogsNewMission) => {
  return (
    <Dialog
      onClose={onClose}
      aria-labelledby='customized-dialog-title'
      open={open}
      fullWidth
      PaperProps={{ sx: { overflow: 'visible', minHeight: '80vh', minWidth: '95%', marginTop: 'auto !important', background: '#000000d9' } }}
    >
      <DialogTitle id='customized-dialog-title'>

        <IconButton
          aria-label="close"
          size="small"
          className='bg-error rounded-sm p-0 absolute right-4 top-4'
          onClick={onClose}
        >
          <CloseIcon className='font-bold text-3xl text-white' />
        </IconButton>
      </DialogTitle>
      <DialogContent>

        <div className=' text-center'>

          {config?.siteTemplate?.restartMission.icon ? (

            <div className='max-w-[150px] mx-auto'>
              <Image src={config?.siteTemplate?.restartMission.icon} width={100} height={100} alt="logo" style={{ width: '100%', height: 'auto' }} />
            </div>
          ) : (
            <></>
          )}



          <div className='text-white'>
            <p className="mb-2 mt-10 font-bold text-2xl">{config?.siteTemplate?.restartMission.title}</p>
            <p className="mb-10 text-lg">{config?.siteTemplate?.restartMission.subtitle}</p>

          </div>

          <div className='max-w-[150px] mx-auto'>
            <Button
              variant='contained'
              onClick={onCreateMission}
              disabled={isLoading}
              style={{
                background: `linear-gradient(to bottom, ${config?.siteTemplate?.mainClient.button_get_gradient_start}, ${config?.siteTemplate?.mainClient.button_get_gradient_end})`,
                color: config?.siteTemplate?.mainClient.button_get_text_color
              }}
              className='m-auto border-none text-lg font-bold min-w-full rounded-full'
            >
              {isLoading ? 'กำลังรับ...' : 'รับภารกิจใหม่'}
            </Button>
          </div>


        </div>


      </DialogContent>
    </Dialog>
  )
}

export default DialogsNewMission
