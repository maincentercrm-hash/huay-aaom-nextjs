'use client'

import React, { useState, useEffect } from 'react';

// MUI Imports
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Snackbar from '@mui/material/Snackbar'
import Grid from '@mui/material/Grid'
import Divider from '@mui/material/Divider'

import { useConfig } from '@/actions/useConfig';
import type { FlexMessages, BaseFlexMessageContent } from '@/types/administrator/configTypes';
import FileUpload from './fileUpload';

const FlexMessageSetting: React.FC = () => {
  // Remove tab state since we're using accordions now

  const [flexMessages, setFlexMessages] = useState<FlexMessages>({
    followup: { title: '', description: '', subDescription: '', buttonTitle: '', buttonUrl: '', imageUrl: '' },
    missionSuccess: { title: '', description: '', imageUrl: '' },
    missionFailed: { title: '', description: '', imageUrl: '' },
    missionComplete: { title: '', description: '', subDescription: '', buttonTitle: '', buttonUrl: '', imageUrl: '' },
    getReward: { title: '', description: '', imageUrl: '' },
    rewardNotification: { title: '', description: '', subDescription: '', buttonTitle: '', buttonUrl: '', imageUrl: '' },
  });

  const [selectedFiles, setSelectedFiles] = useState<Record<keyof FlexMessages, File | null>>({
    followup: null,
    missionSuccess: null,
    missionFailed: null,
    missionComplete: null,
    getReward: null,
    rewardNotification: null,
  });

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const { getConfig, updateFlexMessageSettings, uploadImage, isLoading, error } = useConfig();

  useEffect(() => {
    const fetchConfig = async () => {
      const config = await getConfig();

      if (config && config.flexMessages) {
        setFlexMessages(config.flexMessages);
      }
    };

    fetchConfig();
  }, []);

  // Remove handleChange since we don't need it for accordions

  const handleSaveConfig = async () => {
    try {
      console.log("Starting to save config...");
      const updatedFlexMessages = { ...flexMessages };

      for (const [type, file] of Object.entries(selectedFiles)) {
        if (file) {
          console.log(`Uploading image for ${type}...`);
          const imageUrl = await uploadImage(file, type as keyof FlexMessages);

          if (imageUrl) {
            console.log(`Image uploaded successfully for ${type}: ${imageUrl}`);
            updatedFlexMessages[type as keyof FlexMessages].imageUrl = imageUrl;
          } else {
            console.error(`Failed to upload image for ${type}`);
          }
        }
      }

      setFlexMessages(updatedFlexMessages);

      const updatedConfig = await updateFlexMessageSettings(updatedFlexMessages);

      if (updatedConfig) {
        console.log("Flex message configuration saved successfully", updatedConfig);
        setSnackbarMessage('Flex message configuration saved successfully');
        setSnackbarOpen(true);

        setSelectedFiles({
          followup: null,
          missionSuccess: null,
          missionFailed: null,
          missionComplete: null,
          getReward: null,
          rewardNotification: null,
        });
      } else {
        throw new Error('Failed to save flex message configuration');
      }
    } catch (error) {
      console.error("Error saving config:", error);
      setSnackbarMessage('Failed to save flex message configuration');
      setSnackbarOpen(true);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  const handleFlexMessageChange = (type: keyof FlexMessages, field: keyof BaseFlexMessageContent, value: string) => {
    setFlexMessages(prev => ({
      ...prev,
      [type]: { ...prev[type], [field]: value }
    }));
  };

  const handleFileSelected = (type: keyof FlexMessages, file: File | null) => {
    setSelectedFiles(prev => ({
      ...prev,
      [type]: file
    }));
  };

  if (isLoading) return <Typography>Loading...</Typography>;
  if (error) return <Typography>Error: {error}</Typography>;

  const getMessageTypeIcon = (type: keyof FlexMessages) => {
    const icons = {
      followup: 'tabler-message-circle-2',
      missionSuccess: 'tabler-circle-check',
      missionFailed: 'tabler-circle-x',
      missionComplete: 'tabler-trophy',
      getReward: 'tabler-gift',
      rewardNotification: 'tabler-bell-ring'
    }


    return icons[type] || 'tabler-message'
  }

  const getMessageTypeTitle = (type: keyof FlexMessages) => {
    const titles = {
      followup: 'ข้อความติดตาม',
      missionSuccess: 'มิชชันสำเร็จ',
      missionFailed: 'มิชชันล้มเหลว',
      missionComplete: 'มิชชันเสร็จสิ้น',
      getReward: 'รับรางวัล',
      rewardNotification: 'แจ้งเตือนรางวัล'
    }


    return titles[type] || type
  }

  return (
    <Box>
      {(Object.keys(flexMessages) as Array<keyof FlexMessages>).map((type) => (
        <Accordion key={type}>
          <AccordionSummary
            expandIcon={<i className='tabler-chevron-down' />}
            aria-controls={`${type}-content`}
            id={`${type}-header`}
          >
            <Typography variant="h6">
              <i className={getMessageTypeIcon(type)} style={{ marginRight: 8 }} />
              {getMessageTypeTitle(type)}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            {/* ข้อมูลพื้นฐาน */}
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600, color: 'primary.main', mb: 2 }}>
              <i className='tabler-info-circle' style={{ marginRight: 8 }} />
              ข้อมูลข้อความ
            </Typography>

            <Grid container spacing={3}>
              {/* รูปภาพ */}
              <Grid item xs={12} md={4}>
                <FileUpload
                  onFileSelected={(file) => handleFileSelected(type, file)}
                  currentImageUrl={flexMessages[type].imageUrl}
                />
              </Grid>

              {/* เนื้อหาข้อความ */}
              <Grid item xs={12} md={8}>
                <TextField
                  fullWidth
                  label="หัวข้อ"
                  value={flexMessages[type].title}
                  onChange={(e) => handleFlexMessageChange(type, 'title', e.target.value)}
                  margin="dense"
                  size="small"
                  helperText="หัวข้อหลักของข้อความ"
                />
                <TextField
                  fullWidth
                  label="รายละเอียด"
                  multiline
                  rows={4}
                  value={flexMessages[type].description}
                  onChange={(e) => handleFlexMessageChange(type, 'description', e.target.value)}
                  margin="dense"
                  size="small"
                  helperText="เนื้อหาหลักของข้อความ"
                />

                {/* ฟิลด์เพิ่มเติม */}
                {['followup', 'missionComplete', 'rewardNotification'].includes(type) && (
                  <>
                    <Divider sx={{ my: 2 }} />
                    <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600, color: 'secondary.main', mb: 2 }}>
                      <i className='tabler-settings-cog' style={{ marginRight: 8 }} />
                      การตั้งค่าเพิ่มเติม
                    </Typography>

                    <TextField
                      fullWidth
                      label="รายละเอียดเพิ่มเติม"
                      multiline
                      rows={2}
                      value={(flexMessages[type] as BaseFlexMessageContent).subDescription || ''}
                      onChange={(e) => handleFlexMessageChange(type, 'subDescription', e.target.value)}
                      margin="dense"
                      size="small"
                      helperText="ข้อความรองเพิ่มเติม"
                    />
                    <TextField
                      fullWidth
                      label="ข้อความปุ่ม"
                      value={(flexMessages[type] as BaseFlexMessageContent).buttonTitle}
                      onChange={(e) => handleFlexMessageChange(type, 'buttonTitle', e.target.value)}
                      margin="dense"
                      size="small"
                      helperText="ข้อความที่แสดงบนปุ่ม"
                    />
                    <TextField
                      fullWidth
                      label="ลิงก์ปุ่ม"
                      value={(flexMessages[type] as BaseFlexMessageContent).buttonUrl}
                      onChange={(e) => handleFlexMessageChange(type, 'buttonUrl', e.target.value)}
                      margin="dense"
                      size="small"
                      helperText="URL ที่จะเปิดเมื่อกดปุ่ม"
                    />
                  </>
                )}
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>
      ))}

      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleSaveConfig}
          size="large"
          disabled={isLoading}
          startIcon={<i className='tabler-device-floppy' />}
        >
          บันทึกการตั้งค่า Flex Message ทั้งหมด
        </Button>
      </Box>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        message={snackbarMessage}
      />
    </Box>
  );
};

export default FlexMessageSetting;
