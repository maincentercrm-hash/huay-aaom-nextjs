import { useState } from 'react'

import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import IconButton from '@mui/material/IconButton'
import NotificationsIcon from '@mui/icons-material/Notifications'
import CloseIcon from '@mui/icons-material/Close'
import Pagination from '@mui/material/Pagination'
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord' // เพิ่ม import นี้

import Badge from '@/@core/components/mui/Badge'
import { useMessageLogs } from '@/actions/useMessageLogs'

type propsDialogMessage = {
  userId: string | undefined
}

const DialogsMessage = ({ userId }: propsDialogMessage) => {
  const [open, setOpen] = useState<boolean>(false)

  const { messages, isLoading, error, markAsRead, pagination, handlePageChange } = useMessageLogs(userId || '')

  const handleClickOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  const handleMessageClick = (messageId: string) => {
    markAsRead(messageId)
  }

  const handlePaginationChange = (event: React.ChangeEvent<unknown>, value: number) => {
    handlePageChange(value);
  };

  const unreadCount = messages?.filter(msg => msg.status === 'unread').length || 0

  return (
    <>
      <Badge color="error" badgeContent={unreadCount} max={99} className='ml-auto my-auto' onClick={handleClickOpen}>
        <NotificationsIcon fontSize="inherit" className='text-white text-[26px]' />
      </Badge>

      <Dialog
        onClose={handleClose}
        aria-labelledby='customized-dialog-title'
        open={open}
        fullWidth
        PaperProps={{ sx: { overflow: 'visible', minHeight: '80vh', minWidth: '95%', marginTop: 'auto !important' } }}
      >
        <DialogTitle id='customized-dialog-title'>
          <Typography variant='h5' component='span'>
            ข้อความแจ้งเตือน
          </Typography>
          <IconButton
            aria-label="close"
            size="small"
            className='bg-error rounded-sm p-0 absolute right-4 top-4'
            onClick={handleClose}>
            <CloseIcon className='font-bold text-3xl text-white' />
          </IconButton>
        </DialogTitle>
        <DialogContent className='pb-[50px]'>
          {isLoading && <p>Loading messages...</p>}
          {error && <p>Error loading messages: {error.message}</p>}

          {pagination && (
            <div className="mt-4 flex justify-center">
              <Pagination
                count={pagination.totalPages}
                page={pagination.currentPage}
                onChange={handlePaginationChange}
                variant="outlined"
                shape="rounded"
                className='mb-4'
              />
            </div>
          )}

          {messages && messages.map((message) => (
            <div
              key={message._id}
              onClick={() => handleMessageClick(message._id)}
              className={`py-2 border-b ${message.status === 'sent' ? 'bg-blue-100' : ''} cursor-pointer relative`}
            >
              {message.status === 'unread' && (
                <FiberManualRecordIcon
                  className="absolute top-2 right-2 text-red-500"
                  style={{ fontSize: '12px' }}
                />
              )}
              <h3 className="font-bold">{message.flex_content.title}</h3>
              <p>{message.flex_content.description}</p>
              {message.flex_content.sub_description && (
                <p className="text-sm text-gray-600">{message.flex_content.sub_description}</p>
              )}
              <p className="text-xs text-gray-500 mt-2">
                ส่งเมื่อ: {new Date(message.sent_at).toLocaleString()}
              </p>
            </div>
          ))}

        </DialogContent>
      </Dialog>
    </>
  )
}

export default DialogsMessage
