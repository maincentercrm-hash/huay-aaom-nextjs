'use client'

import { useState, useEffect } from 'react'

// MUI Imports
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Snackbar from '@mui/material/Snackbar'
import IconButton from '@mui/material/IconButton'
import CloseIcon from '@mui/icons-material/Close'

import type { Config } from '@/types/administrator/configTypes';
import { useConfig } from '@/actions/useConfig'

const MainSetting = () => {
  // Remove tab state since we're using accordions now

  const [config, setConfig] = useState<Config>({
    liff_id: '',
    channel_access_token: '',
    channel_secret: '',
    tiers: [],
    telegram_bot_token: '',
    telegram_chat_id: '',
    firebase_config: {
      credential: '',
      bucketName: ''
    },
    flexMessages: {
      followup: { title: '', description: '', imageUrl: '' },
      missionSuccess: { title: '', description: '', imageUrl: '' },
      missionFailed: { title: '', description: '', imageUrl: '' },
      missionComplete: { title: '', description: '', imageUrl: '' },
      getReward: { title: '', description: '', imageUrl: '' },
      rewardNotification: { title: '', description: '', imageUrl: '' }
    },
    api_endpoint: '', // Initialize new field
    api_key: '', // Initialize new field
    line_at: '', // Initialize new field
    line_sync_url: ''
  })

  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')

  const { saveConfig, getConfig, isLoading, error } = useConfig()

  useEffect(() => {
    const fetchConfig = async () => {
      const fetchedConfig = await getConfig()

      if (fetchedConfig) {
        setConfig(fetchedConfig)
      }
    }

    fetchConfig()
  }, [])

  // Remove handleChange since we don't need it for accordions

  const handleInputChange = (field: keyof Config, value: string) => {
    setConfig(prevConfig => ({ ...prevConfig, [field]: value }))
  }

  const handleFirebaseInputChange = (field: 'credential' | 'bucketName', value: string) => {
    setConfig(prevConfig => ({
      ...prevConfig,
      firebase_config: { ...prevConfig.firebase_config, [field]: value }
    }))
  }

  const handleSaveConfig = async () => {
    try {
      const savedConfig = await saveConfig(config)

      if (savedConfig) {
        setSnackbarMessage('Configuration saved successfully')
        setSnackbarOpen(true)
      } else {
        throw new Error('Failed to save configuration')
      }
    } catch (error) {
      setSnackbarMessage('Failed to save configuration')
      setSnackbarOpen(true)
    }
  }

  const handleCloseSnackbar = (event: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') {
      return
    }

    setSnackbarOpen(false)
  }

  if (isLoading) {
    return (<p>กำลังโหลด...</p>)
  }

  if (error) {
    return (<p>เกิดข้อผิดพลาด: {error}</p>)
  }

  return (
    <>
      {/* LIFF Settings Accordion */}
      <Accordion>
        <AccordionSummary
          expandIcon={<i className='tabler-chevron-down' />}
          aria-controls="liff-content"
          id="liff-header"
        >
          <Typography variant="h6">
            <i className='tabler-plug' style={{ marginRight: 8 }} />
            LIFF Settings
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box component="form" noValidate autoComplete="off" sx={{ width: '100%' }}>
            <TextField
              fullWidth
              label="LIFF ID"
              variant="outlined"
              value={config.liff_id}
              size='small'
              onChange={(e) => handleInputChange('liff_id', e.target.value)}
              margin="dense"
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleSaveConfig}
              sx={{ mt: 2 }}
              disabled={isLoading}
            >
              Save LIFF ID
            </Button>
          </Box>
        </AccordionDetails>
      </Accordion>

      {/* Message API Settings Accordion */}
      <Accordion>
        <AccordionSummary
          expandIcon={<i className='tabler-chevron-down' />}
          aria-controls="message-api-content"
          id="message-api-header"
        >
          <Typography variant="h6">
            <i className='tabler-message-2' style={{ marginRight: 8 }} />
            Message API Settings
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box component="form" noValidate autoComplete="off" sx={{ width: '100%' }}>
            <TextField
              fullWidth
              label="Channel Access Token"
              variant="outlined"
              value={config.channel_access_token}
              size='small'
              onChange={(e) => handleInputChange('channel_access_token', e.target.value)}
              margin="dense"
            />
            <TextField
              fullWidth
              label="Channel Secret"
              variant="outlined"
              value={config.channel_secret}
              size='small'
              onChange={(e) => handleInputChange('channel_secret', e.target.value)}
              margin="dense"
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleSaveConfig}
              sx={{ mt: 2 }}
              disabled={isLoading}
            >
              Save Message API Settings
            </Button>
          </Box>
        </AccordionDetails>
      </Accordion>

      {/* Telegram Settings Accordion */}
      <Accordion>
        <AccordionSummary
          expandIcon={<i className='tabler-chevron-down' />}
          aria-controls="telegram-content"
          id="telegram-header"
        >
          <Typography variant="h6">
            <i className='tabler-brand-telegram' style={{ marginRight: 8 }} />
            Telegram Settings
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box component="form" noValidate autoComplete="off" sx={{ width: '100%' }}>
            <TextField
              fullWidth
              label="Telegram Bot Token"
              variant="outlined"
              value={config.telegram_bot_token}
              size='small'
              onChange={(e) => handleInputChange('telegram_bot_token', e.target.value)}
              margin="dense"
            />
            <TextField
              fullWidth
              label="Telegram Chat ID"
              variant="outlined"
              value={config.telegram_chat_id}
              size='small'
              onChange={(e) => handleInputChange('telegram_chat_id', e.target.value)}
              margin="dense"
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleSaveConfig}
              sx={{ mt: 2 }}
              disabled={isLoading}
            >
              Save Telegram Settings
            </Button>
          </Box>
        </AccordionDetails>
      </Accordion>

      {/* Firebase Settings Accordion */}
      <Accordion>
        <AccordionSummary
          expandIcon={<i className='tabler-chevron-down' />}
          aria-controls="firebase-content"
          id="firebase-header"
        >
          <Typography variant="h6">
            <i className='tabler-brand-firebase' style={{ marginRight: 8 }} />
            Firebase Settings
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box component="form" noValidate autoComplete="off" sx={{ width: '100%' }}>
            <TextField
              fullWidth
              label="Firebase Admin SDK Credential JSON"
              variant="outlined"
              value={config.firebase_config.credential}
              size='small'
              multiline
              rows={8}
              onChange={(e) => handleFirebaseInputChange('credential', e.target.value)}
              margin="dense"
            />
            <TextField
              fullWidth
              label="Firebase Storage Bucket Name"
              variant="outlined"
              value={config.firebase_config.bucketName}
              size='small'
              onChange={(e) => handleFirebaseInputChange('bucketName', e.target.value)}
              margin="dense"
              helperText="Example: your-project-id.appspot.com"
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleSaveConfig}
              sx={{ mt: 2 }}
              disabled={isLoading}
            >
              Save Firebase Settings
            </Button>
          </Box>
        </AccordionDetails>
      </Accordion>

      {/* External API Config Accordion */}
      <Accordion>
        <AccordionSummary
          expandIcon={<i className='tabler-chevron-down' />}
          aria-controls="external-api-content"
          id="external-api-header"
        >
          <Typography variant="h6">
            <i className='tabler-api' style={{ marginRight: 8 }} />
            External API Config
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box component="form" noValidate autoComplete="off" sx={{ width: '100%' }}>
            <TextField
              fullWidth
              label="API Endpoint"
              variant="outlined"
              value={config.api_endpoint}
              size='small'
              onChange={(e) => handleInputChange('api_endpoint', e.target.value)}
              margin="dense"
            />
            <TextField
              fullWidth
              label="API Key"
              variant="outlined"
              value={config.api_key}
              size='small'
              onChange={(e) => handleInputChange('api_key', e.target.value)}
              margin="dense"
            />
            <TextField
              fullWidth
              label="LINE@"
              variant="outlined"
              value={config.line_at}
              size='small'
              onChange={(e) => handleInputChange('line_at', e.target.value)}
              margin="dense"
            />
            <TextField
              fullWidth
              label="LINE@ SYNC URL"
              variant="outlined"
              value={config.line_sync_url}
              size='small'
              onChange={(e) => handleInputChange('line_sync_url', e.target.value)}
              margin="dense"
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleSaveConfig}
              sx={{ mt: 2 }}
              disabled={isLoading}
            >
              Save External API Config
            </Button>
          </Box>
        </AccordionDetails>
      </Accordion>
      <Snackbar
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        message={snackbarMessage}
        action={
          <IconButton
            size="small"
            aria-label="close"
            color="inherit"
            onClick={handleCloseSnackbar}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        }
      />
    </>
  )
}

export default MainSetting
