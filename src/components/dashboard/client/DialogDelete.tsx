// React Imports
import { useContext } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'

import { ItemsContext } from './MainClient'
import { useDeleteClient } from '@/actions/useClients'

const DialogDelete = () => {
  const { select, openDel, setOpenDel } = useContext(ItemsContext);

  // ใช้ useDeleteClient hook
  const deleteClientMutation = useDeleteClient(() => {
    setOpenDel(false);
  });

  const handleClose = () => {
    setOpenDel(false)
  }

  const handleDelete = async () => {
    if (select?.id) {
      await deleteClientMutation.mutate(select.id);
    }
  }


  return (
    <>

      <Dialog
        open={openDel}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            handleClose()
          }
        }}
      >

        <DialogContent>
          <h3>ต้องการลบข้อมูล ?</h3>
          <p className='text-md'>ชื่อ: {select?.displayName}</p>
          <p className='text-md'>เบอร์โทรศัพท์: {select?.phoneNumber || '-'}</p>
        </DialogContent>
        <DialogActions className='dialog-actions-dense p-6'>
          <Button
            onClick={handleDelete}
            variant='contained'
            color='error'
            disabled={deleteClientMutation.isPending}
          >
            {deleteClientMutation.isPending ? 'กำลังลบ...' : 'ลบข้อมูล'}
          </Button>
          <Button onClick={handleClose} variant='outlined'>ปิดหน้าจอ</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default DialogDelete
