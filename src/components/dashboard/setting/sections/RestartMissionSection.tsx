'use client'

import React from 'react';

import { TextField, Grid, Typography } from '@mui/material';

import type { SiteTemplateConfig } from '@/types/administrator/configTypes';
import FileUpload from '../fileUpload';

interface RestartMissionSectionProps {
  config: SiteTemplateConfig;
  onConfigChange: (field: keyof SiteTemplateConfig, nestedField: string, value: string) => void;
  onFileSelected: (section: string, field: string, file: File | null) => void;
}

const RestartMissionSection: React.FC<RestartMissionSectionProps> = ({
  config,
  onConfigChange,
  onFileSelected
}) => {
  return (
    <>


      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <FileUpload
            onFileSelected={(file) => onFileSelected('restartMission', 'icon', file)}
            currentImageUrl={config.restartMission.icon}
          />
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
            ไอคอนสำหรับหน้าเริ่มมิชชันใหม่
          </Typography>
        </Grid>

        <Grid item xs={12} md={8}>
          <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'secondary.main', mb: 2 }}>
            <i className='tabler-text-size' style={{ marginRight: 8 }} />
            ข้อความ
          </Typography>

          <TextField
            fullWidth
            label="หัวข้อ"
            value={config.restartMission.title}
            onChange={(e) => onConfigChange('restartMission', 'title', e.target.value)}
            margin="dense"
            size="small"
            helperText="หัวข้อหลักในหน้าเริ่มมิชชันใหม่"
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="หัวข้อย่อย"
            value={config.restartMission.subtitle}
            onChange={(e) => onConfigChange('restartMission', 'subtitle', e.target.value)}
            margin="dense"
            size="small"
            helperText="คำอธิบายเพิ่มเติม"
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="ข้อความปุ่ม"
            value={config.restartMission.buttonTitle}
            onChange={(e) => onConfigChange('restartMission', 'buttonTitle', e.target.value)}
            margin="dense"
            size="small"
            helperText="ข้อความที่แสดงบนปุ่มเริ่มมิชชันใหม่"
          />
        </Grid>
      </Grid>
    </>
  );
};

export default RestartMissionSection;
