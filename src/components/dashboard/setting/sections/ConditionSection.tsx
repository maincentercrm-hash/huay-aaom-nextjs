'use client'

import React from 'react';

import { TextField, Button, Typography, Grid, Box } from '@mui/material';

import type { SiteTemplateConfig } from '@/types/administrator/configTypes';
import ColorPicker from '../colorPicker';

interface ConditionSectionProps {
  config: SiteTemplateConfig;
  onConfigChange: (field: keyof SiteTemplateConfig, nestedField: string, value: string) => void;
  onAddCondition: () => void;
  onRemoveCondition: (index: number) => void;
  onConditionChange: (index: number, value: string) => void;
}

const ConditionSection: React.FC<ConditionSectionProps> = ({
  config,
  onConfigChange,
  onAddCondition,
  onRemoveCondition,
  onConditionChange
}) => {
  return (
    <>


      {/* Condition Items */}
      <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'secondary.main', mb: 2 }}>
        <i className='tabler-edit' style={{ marginRight: 8 }} />
        รายการเงื่อนไข
      </Typography>

      {config.condition && config.condition.items && config.condition.items.length > 0 ? (
        config.condition.items.map((item, index) => (
          <Box key={index} sx={{ mb: 2 }}>
            <Grid container spacing={2} alignItems="flex-end">
              <Grid item xs={12} md={10}>
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  label={`เงื่อนไขข้อที่ ${index + 1}`}
                  value={item}
                  onChange={(e) => onConditionChange(index, e.target.value)}
                  margin="dense"
                  size="small"
                  helperText="ข้อความเงื่อนไขการใช้งาน"
                />
              </Grid>
              <Grid item xs={12} md={2}>
                <Button
                  onClick={() => onRemoveCondition(index)}
                  variant="outlined"
                  color="error"
                  fullWidth
                  startIcon={<i className='tabler-trash' />}
                >
                  ลบ
                </Button>
              </Grid>
            </Grid>
          </Box>
        ))
      ) : (
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          ยังไม่มีเงื่อนไขการใช้งาน
        </Typography>
      )}

      <Button
        onClick={onAddCondition}
        variant="contained"
        color="success"
        startIcon={<i className='tabler-plus' />}
        sx={{ mb: 4 }}
      >
        เพิ่มเงื่อนไขใหม่
      </Button>

      {/* Color Settings */}
      <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'warning.main', mb: 2 }}>
        <i className='tabler-palette' style={{ marginRight: 8 }} />
        สีสันกล่องเงื่อนไข
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <ColorPicker
            color={config.condition?.box_gradient_start || ''}
            onChange={(color) => onConfigChange('condition', 'box_gradient_start', color)}
            label="สีเริ่มต้นกล่องเงื่อนไข"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <ColorPicker
            color={config.condition?.box_gradient_end || ''}
            onChange={(color) => onConfigChange('condition', 'box_gradient_end', color)}
            label="สีสิ้นสุดกล่องเงื่อนไข"
          />
        </Grid>
      </Grid>
    </>
  );
};

export default ConditionSection;
