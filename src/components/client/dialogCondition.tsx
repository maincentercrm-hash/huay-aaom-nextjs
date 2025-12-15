import { useState } from 'react'

import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import CloseIcon from '@mui/icons-material/Close'
import IconButton from '@mui/material/IconButton'

import type { Config } from '@/types/administrator/configTypes'

type propsDialogsCondition = {
  config: Config | undefined;
}

const DialogsCondition = ({ config }: propsDialogsCondition) => {
  const [open, setOpen] = useState<boolean>(false)

  const handleClickOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  return (
    <>
      <p
        onClick={handleClickOpen}
        className='cursor-pointer text-lg'
      >
        เงื่อนไข
      </p>

      <Dialog
        onClose={handleClose}
        aria-labelledby='customized-dialog-title'
        open={open}
        PaperProps={{ sx: { overflow: 'visible', minHeight: '80vh', minWidth: '95%', marginTop: 'auto !important' } }}
      >
        <DialogTitle id='customized-dialog-title'>
          <Typography variant='h5' component='span'>
            เงื่อนไข
          </Typography>

          <IconButton
            aria-label="close"
            size="small"
            className='bg-error rounded-sm p-0 absolute right-4 top-4'
            onClick={handleClose}>
            <CloseIcon className='font-bold text-3xl text-white' />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          <div
            className='p-2'
            style={{
              background: `linear-gradient(${config?.siteTemplate?.condition.box_gradient_start}, ${config?.siteTemplate?.condition.box_gradient_end})`,
              borderRadius: '8px',
              padding: '16px'
            }}
          >
            {config?.siteTemplate?.condition.items.map((item, index) => (
              <p key={index} className='mb-2'>
                {item}
              </p>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default DialogsCondition
