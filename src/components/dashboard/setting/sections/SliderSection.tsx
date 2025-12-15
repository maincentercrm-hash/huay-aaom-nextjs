'use client'

import React from 'react';

import { TextField, Button, Typography, Grid, Box } from '@mui/material';

import type { SiteTemplateConfig } from '@/types/administrator/configTypes';
import FileUpload from '../fileUpload';

interface SliderSectionProps {
  config: SiteTemplateConfig;
  onSliderChange: (index: number, field: 'url' | 'link', value: string) => void;
  onAddSlider: () => void;
  onRemoveSlider: (index: number) => void;
  onFileSelected: (section: string, field: string, file: File | null) => void;
}

const SliderSection: React.FC<SliderSectionProps> = ({
  config,
  onSliderChange,
  onAddSlider,
  onRemoveSlider,
  onFileSelected
}) => {
  return (
    <>


      {config.slider?.images && config.slider.images.length > 0 ? (
        config.slider.images.map((image, index) => (
          <Box key={index} sx={{ mb: 3 }}>
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
              <i className='tabler-photo' style={{ marginRight: 8 }} />
              สไลเดอร์ที่ {index + 1}
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={4}>
                <FileUpload
                  onFileSelected={(file) => onFileSelected(`slider.images.${index}`, 'url', file)}
                  currentImageUrl={image.url}
                />
              </Grid>

              <Grid item xs={12} md={8}>
                <TextField
                  fullWidth
                  label="ลิงก์เมื่อคลิก"
                  value={image.link}
                  onChange={(e) => onSliderChange(index, 'link', e.target.value)}
                  margin="dense"
                  size="small"
                  helperText="URL ที่จะเปิดเมื่อคลิกที่รูปภาพ"
                  sx={{ mb: 2 }}
                />

                <Button
                  onClick={() => onRemoveSlider(index)}
                  variant="outlined"
                  color="error"
                  startIcon={<i className='tabler-trash' />}
                >
                  ลบสไลเดอร์นี้
                </Button>
              </Grid>
            </Grid>
          </Box>
        ))
      ) : (
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          ไม่พบข้อมูลสไลเดอร์
        </Typography>
      )}

      <Button
        onClick={onAddSlider}
        variant="contained"
        color="success"
        startIcon={<i className='tabler-plus' />}
        sx={{ mt: 2 }}
      >
        เพิ่มสไลเดอร์ใหม่
      </Button>
    </>
  );
};

export default SliderSection;
