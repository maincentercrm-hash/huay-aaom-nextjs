'use client'

import React from 'react';

import { TextField, Grid, Typography, Divider } from '@mui/material';

import type { SiteTemplateConfig } from '@/types/administrator/configTypes';
import FileUpload from '../fileUpload';
import ColorPicker from '../colorPicker';

interface MainClientSectionProps {
  config: SiteTemplateConfig;
  onConfigChange: (field: keyof SiteTemplateConfig, nestedField: string, value: string) => void;
  onFileSelected: (section: string, field: string, file: File | null) => void;
}

const MainClientSection: React.FC<MainClientSectionProps> = ({
  config,
  onConfigChange,
  onFileSelected
}) => {
  return (
    <>


      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <FileUpload
            onFileSelected={(file) => onFileSelected('mainClient', 'background', file)}
            currentImageUrl={config.mainClient.background}
          />
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
            รูปพื้นหลังหน้าหลัก
          </Typography>
        </Grid>

        <Grid item xs={12} md={8}>
          {/* Navigation Settings */}
          <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'secondary.main', mb: 2 }}>
            <i className='tabler-navigation' style={{ marginRight: 8 }} />
            การตั้งค่าแถบนำทาง
          </Typography>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6}>
              <ColorPicker
                color={config.mainClient.nav_color}
                onChange={(color) => onConfigChange('mainClient', 'nav_color', color)}
                label="สีแถบนำทาง"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <ColorPicker
                color={config.mainClient.nav_text_color}
                onChange={(color) => onConfigChange('mainClient', 'nav_text_color', color)}
                label="สีข้อความแถบนำทาง"
              />
            </Grid>
          </Grid>

          <Divider sx={{ my: 3 }} />

          {/* Get Button Settings */}
          <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'success.main', mb: 2 }}>
            <i className='tabler-download' style={{ marginRight: 8 }} />
            ปุ่มรับ (Get Button)
          </Typography>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="ข้อความปุ่มรับ"
                value={config.mainClient.button_get_text}
                onChange={(e) => onConfigChange('mainClient', 'button_get_text', e.target.value)}
                margin="dense"
                size="small"
                helperText="ข้อความที่แสดงบนปุ่มรับ"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <ColorPicker
                color={config.mainClient.button_get_gradient_start}
                onChange={(color) => onConfigChange('mainClient', 'button_get_gradient_start', color)}
                label="สีเริ่มต้นปุ่มรับ"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <ColorPicker
                color={config.mainClient.button_get_gradient_end}
                onChange={(color) => onConfigChange('mainClient', 'button_get_gradient_end', color)}
                label="สีสิ้นสุดปุ่มรับ"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <ColorPicker
                color={config.mainClient.button_get_text_color}
                onChange={(color) => onConfigChange('mainClient', 'button_get_text_color', color)}
                label="สีข้อความปุ่มรับ"
              />
            </Grid>
          </Grid>

          <Divider sx={{ my: 3 }} />

          {/* Next Button Settings */}
          <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'warning.main', mb: 2 }}>
            <i className='tabler-arrow-right' style={{ marginRight: 8 }} />
            ปุ่มถัดไป (Next Button)
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="ข้อความปุ่มถัดไป"
                value={config.mainClient.button_next_text}
                onChange={(e) => onConfigChange('mainClient', 'button_next_text', e.target.value)}
                margin="dense"
                size="small"
                helperText="ข้อความที่แสดงบนปุ่มถัดไป"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <ColorPicker
                color={config.mainClient.button_next_gradient_start}
                onChange={(color) => onConfigChange('mainClient', 'button_next_gradient_start', color)}
                label="สีเริ่มต้นปุ่มถัดไป"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <ColorPicker
                color={config.mainClient.button_next_gradient_end}
                onChange={(color) => onConfigChange('mainClient', 'button_next_gradient_end', color)}
                label="สีสิ้นสุดปุ่มถัดไป"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <ColorPicker
                color={config.mainClient.button_next_text_color}
                onChange={(color) => onConfigChange('mainClient', 'button_next_text_color', color)}
                label="สีข้อความปุ่มถัดไป"
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default MainClientSection;
