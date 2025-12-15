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
import type { TierDetail } from '@/types/administrator/configTypes';

const TierSetting: React.FC = () => {
  // Remove tab state since we're using accordions now

  const [tiers, setTiers] = useState<TierDetail[]>([
    {
      name: 'Tier 1',
      period: 30,
      target: 300,
      reward: 100,
      max_level: 3,
      follow_up_days: 15,
      expire_reward_days: 14,
      max_consecutive_fails: 0,
      notify_before_expire: 86400, // 1 day in seconds
      processing_delay: 60 // 60 minutes default
    },
    {
      name: 'Tier 2',
      period: 30,
      target: 300,
      reward: 200,
      max_level: 3,
      follow_up_days: 15,
      expire_reward_days: 14,
      max_consecutive_fails: 0,
      notify_before_expire: 86400, // 1 day in seconds
      processing_delay: 60 // 60 minutes default
    },
    {
      name: 'Tier 3',
      period: 30,
      target: 300,
      reward: 300,
      max_level: -1,
      follow_up_days: 15,
      expire_reward_days: 90,
      max_consecutive_fails: 3,
      notify_interval: 604800, // 1 day in seconds
      processing_delay: 60 // 60 minutes default
    },
  ]);

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const { getConfig, updateTierSettings, isLoading, error } = useConfig();

  useEffect(() => {
    const fetchConfig = async () => {
      const config = await getConfig();

      if (config && config.tiers) {
        setTiers(config.tiers);
      }
    };

    fetchConfig();
  }, []);

  // Remove handleChange since we don't need it for accordions

  const handleSaveConfig = async () => {
    try {
      const updatedConfig = await updateTierSettings(tiers);

      if (updatedConfig) {
        setSnackbarMessage('Tier configuration saved successfully');
        setSnackbarOpen(true);
      } else {
        throw new Error('Failed to save tier configuration');
      }
    } catch (error) {
      setSnackbarMessage('Failed to save tier configuration');
      setSnackbarOpen(true);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  const handleTierChange = (index: number, field: keyof TierDetail, value: string | number) => {
    const newTiers = [...tiers];

    newTiers[index] = { ...newTiers[index], [field]: value };
    setTiers(newTiers);
  };

  if (isLoading) return <Typography>Loading...</Typography>;
  if (error) return <Typography>Error: {error}</Typography>;

  const getTierIcon = (index: number) => {
    const icons = ['tabler-trophy', 'tabler-crown', 'tabler-diamond']


    return icons[index] || 'tabler-star'
  }

  return (
    <Box>
      {tiers.map((tier, index) => (
        <Accordion key={index}>
          <AccordionSummary
            expandIcon={<i className='tabler-chevron-down' />}
            aria-controls={`tier-${index + 1}-content`}
            id={`tier-${index + 1}-header`}
          >
            <Typography variant="h6">
              <i className={getTierIcon(index)} style={{ marginRight: 8 }} />
              {tier.name} - รางวัล {tier.reward} บาท
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            {/* ข้อมูลพื้นฐาน */}
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600, color: 'primary.main', mb: 2 }}>
              <i className='tabler-info-circle' style={{ marginRight: 8 }} />
              ข้อมูลพื้นฐาน
            </Typography>
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="ชื่อ Tier"
                  value={tier.name}
                  onChange={(e) => handleTierChange(index, 'name', e.target.value)}
                  margin="dense"
                  size="small"
                  helperText="ชื่อของระดับมิชชัน"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="เป้าหมายยอดเดิมพัน"
                  type="number"
                  value={tier.target}
                  onChange={(e) => handleTierChange(index, 'target', parseInt(e.target.value))}
                  margin="dense"
                  size="small"
                  helperText="ยอดเดิมพันที่ต้องทำให้ได้ในแต่ละวัน"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="รางวัล (บาท)"
                  type="number"
                  value={tier.reward}
                  onChange={(e) => handleTierChange(index, 'reward', parseInt(e.target.value))}
                  margin="dense"
                  size="small"
                  helperText="จำนวนเงินรางวัลที่จะได้รับ"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="จำนวน Level สูงสุด"
                  type="number"
                  value={tier.max_level}
                  onChange={(e) => handleTierChange(index, 'max_level', parseInt(e.target.value))}
                  margin="dense"
                  size="small"
                  helperText="ใส่ -1 หากไม่ต้องการจำกัด"
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />

            {/* การตั้งเวลา */}
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600, color: 'warning.main', mb: 2 }}>
              <i className='tabler-clock' style={{ marginRight: 8 }} />
              การตั้งเวลา
            </Typography>
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="ระยะเวลา (ชั่วโมง)"
                  type="number"
                  value={tier.period}
                  onChange={(e) => handleTierChange(index, 'period', parseInt(e.target.value))}
                  margin="dense"
                  size="small"
                  helperText="จำนวนชั่วโมงที่ต้องทำมิชชันให้สำเร็จ"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="ติดตาม (ชั่วโมง)"
                  type="number"
                  value={tier.follow_up_days}
                  onChange={(e) => handleTierChange(index, 'follow_up_days', parseInt(e.target.value))}
                  margin="dense"
                  size="small"
                  helperText="ส่งข้อความติดตามหลังจากเริ่มมิชชัน"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="หมดอายุรางวัล (ชั่วโมง)"
                  type="number"
                  value={tier.expire_reward_days}
                  onChange={(e) => handleTierChange(index, 'expire_reward_days', parseInt(e.target.value))}
                  margin="dense"
                  size="small"
                  helperText="ถ้าไม่กดรับรางวัลจะหมดอายุหลังจากสำเร็จมิชชัน"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="หน่วงเวลาประมวลผล (นาที)"
                  type="number"
                  value={tier.processing_delay}
                  onChange={(e) => handleTierChange(index, 'processing_delay', parseInt(e.target.value))}
                  margin="dense"
                  size="small"
                  helperText="เวลารอก่อนเริ่มตรวจสอบยอดเดิมพัน"
                />
              </Grid>
            </Grid>

            {/* การตั้งค่าพิเศษ */}
            {(index < 2 || index === 2) && (
              <>
                <Divider sx={{ my: 3 }} />
                <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600, color: 'secondary.main', mb: 2 }}>
                  <i className='tabler-settings-cog' style={{ marginRight: 8 }} />
                  การตั้งค่าพิเศษ
                </Typography>
                <Grid container spacing={2}>
                  {index < 2 && (
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="แจ้งก่อนหมดอายุ (ชั่วโมง)"
                        type="number"
                        value={tier.notify_before_expire}
                        onChange={(e) => handleTierChange(index, 'notify_before_expire', parseInt(e.target.value))}
                        margin="dense"
                        size="small"
                        helperText="แจ้งเตือนก่อนรางวัลหมดอายุ"
                      />
                    </Grid>
                  )}

                  {index === 2 && (
                    <>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="ล้มเหลวติดต่อกันสูงสุด (ครั้ง)"
                          type="number"
                          value={tier.max_consecutive_fails}
                          onChange={(e) => handleTierChange(index, 'max_consecutive_fails', parseInt(e.target.value))}
                          margin="dense"
                          size="small"
                          helperText="จำนวนครั้งที่ล้มเหลวติดต่อกันได้"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="ช่วงเวลาแจ้งเตือน (ชั่วโมง)"
                          type="number"
                          value={tier.notify_interval}
                          onChange={(e) => handleTierChange(index, 'notify_interval', parseInt(e.target.value))}
                          margin="dense"
                          size="small"
                          helperText="ส่งข้อความแจ้งเตือนทุกๆ กี่ชั่วโมง"
                        />
                      </Grid>
                    </>
                  )}
                </Grid>
              </>
            )}

            {/* สรุป Configuration */}
            <Divider sx={{ my: 3 }} />
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600, color: 'success.main', mb: 2 }}>
              <i className='tabler-clipboard-check' style={{ marginRight: 8 }} />
              สรุป Configuration
            </Typography>
            <Typography variant="body2" sx={{
              p: 2,
              backgroundColor: 'action.hover',
              borderRadius: 1,
              lineHeight: 1.6
            }}>
              {tier.name} ต้องทำยอดเดิมพัน {tier.target.toLocaleString()} บาทภายใน {tier.period} ชั่วโมง (ระยะเวลา)
              {tier.max_level === -1 ? ' โดยไม่จำกัดจำนวน Level ' : ` มีทั้งหมด ${tier.max_level} Level `}
              หากสำเร็จครบจะได้รับเงินรางวัล {tier.reward.toLocaleString()} บาท
              มีการติดตามผลใน {tier.follow_up_days} ชั่วโมง
              หาก {tier.name} สำเร็จต้องรับรางวัลใน {tier.expire_reward_days} ชั่วโมง
              {index < 2
                ? ` และจะมีการแจ้งเตือนว่ามิชชันจะหมดอายุใน ${tier.notify_before_expire} ชั่วโมง`
                : ` สามารถล้มเหลวติดต่อกันได้สูงสุด ${tier.max_consecutive_fails} ครั้ง และจะมีการแจ้งเตือนทุกๆ ${tier.notify_interval} ชั่วโมง`
              }
            </Typography>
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
          บันทึกการตั้งค่า Tier ทั้งหมด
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

export default TierSetting;
