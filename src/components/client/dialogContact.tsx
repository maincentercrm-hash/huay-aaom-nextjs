import { useState } from 'react'

import Image from 'next/image'

import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import CloseIcon from '@mui/icons-material/Close'
import IconButton from '@mui/material/IconButton'
import Link from '@mui/material/Link'

import type { Config } from '@/types/administrator/configTypes'

type propsDialogsContact = {
  config: Config | undefined;
}

const DialogsContact = ({ config }: propsDialogsContact) => {
  const [open, setOpen] = useState<boolean>(false)

  const handleClickOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  return (
    <>
      <p
        onClick={handleClickOpen}
        className='cursor-pointer text-lg'
      >
        ติดต่อเรา
      </p>

      <Dialog
        onClose={handleClose}
        aria-labelledby='customized-dialog-title'
        open={open}
        PaperProps={{ sx: { overflow: 'visible', minHeight: '80vh', minWidth: '95%', marginTop: 'auto !important' } }}
      >
        <DialogTitle id='customized-dialog-title'>
          <Typography variant='h5' component='span'>
            ติดต่อเรา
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

          {config?.siteTemplate?.contact.items.map((item, index) => (
            <div key={index}>




              <Link href={item.url} target="_blank" rel="noopener noreferrer" >
                <div className='flex gap-2 mb-4 border border-solid p-4 rounded-md'>
                  <Image src={item.icon} alt={item.title} width={46} height={46} className='my-auto' />
                  <p className='text-lg my-auto text-black'> {item.title}</p>
                </div>
              </Link>

            </div>
          ))}

        </DialogContent>
      </Dialog>
    </>
  )
}

export default DialogsContact
