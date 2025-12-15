'use client'

import React from 'react';

import { TextField, Grid, Typography } from '@mui/material';

import type { SiteTemplateConfig } from '@/types/administrator/configTypes';
import ColorPicker from '../colorPicker';

interface HistoryClientSectionProps {
  config: SiteTemplateConfig;
  onConfigChange: (field: keyof SiteTemplateConfig, nestedField: string, value: string) => void;
}

const HistoryClientSection: React.FC<HistoryClientSectionProps> = ({
  config,
  onConfigChange
}) => {
  return (
    <>

      <Grid container spacing={3}>
        {/* Text Settings */}
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'secondary.main', mb: 2 }}>
            <i className='tabler-text-size' style={{ marginRight: 8 }} />
            ข้อความ
          </Typography>

          <TextField
            fullWidth
            label="หัวข้อ"
            value={config.historyClient.title}
            onChange={(e) => onConfigChange('historyClient', 'title', e.target.value)}
            margin="dense"
            size="small"
            helperText="หัวข้อหลักในหน้าประวัติ"
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="หัวข้อย่อย"
            value={config.historyClient.subtitle}
            onChange={(e) => onConfigChange('historyClient', 'subtitle', e.target.value)}
            margin="dense"
            size="small"
            helperText="หัวข้อรองในหน้าประวัติ"
          />
        </Grid>

        {/* Color Settings */}
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'warning.main', mb: 2 }}>
            <i className='tabler-palette' style={{ marginRight: 8 }} />
            สีสัน
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12}>
              <ColorPicker
                color={config.historyClient.color_title}
                onChange={(color) => onConfigChange('historyClient', 'color_title', color)}
                label="สีหัวข้อ"
              />
            </Grid>
            <Grid item xs={12}>
              <ColorPicker
                color={config.historyClient.color_subtitle}
                onChange={(color) => onConfigChange('historyClient', 'color_subtitle', color)}
                label="สีหัวข้อย่อย"
              />
            </Grid>
            <Grid item xs={12}>
              <ColorPicker
                color={config.historyClient.color_toggle}
                onChange={(color) => onConfigChange('historyClient', 'color_toggle', color)}
                label="สี Toggle"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <ColorPicker
                color={config.historyClient.box_gradient_start}
                onChange={(color) => onConfigChange('historyClient', 'box_gradient_start', color)}
                label="สีเริ่มต้นกล่อง"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <ColorPicker
                color={config.historyClient.box_gradient_end}
                onChange={(color) => onConfigChange('historyClient', 'box_gradient_end', color)}
                label="สีสิ้นสุดกล่อง"
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default HistoryClientSection;
