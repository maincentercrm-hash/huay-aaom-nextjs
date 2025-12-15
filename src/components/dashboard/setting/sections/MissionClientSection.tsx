'use client'

import React from 'react';

import { TextField, Grid, Typography, Divider, Box } from '@mui/material';

import type { SiteTemplateConfig } from '@/types/administrator/configTypes';
import FileUpload from '../fileUpload';
import ColorPicker from '../colorPicker';

interface MissionClientSectionProps {
  config: SiteTemplateConfig;
  onConfigChange: (field: keyof SiteTemplateConfig, nestedField: string, value: string) => void;
  onTierChange: (index: number, field: keyof SiteTemplateConfig['missionClient']['tiers'][0], value: string) => void;
  onFileSelected: (section: string, field: string, file: File | null) => void;
}

const MissionClientSection: React.FC<MissionClientSectionProps> = ({
  config,
  onConfigChange,
  onTierChange,
  onFileSelected
}) => {
  const getTierIcon = (index: number) => {
    const icons = ['tabler-trophy', 'tabler-crown', 'tabler-diamond'];


    return icons[index] || 'tabler-star';
  };

  return (
    <>
      {/* Mission Client Header */}


      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <FileUpload
            onFileSelected={(file) => onFileSelected('missionClient', 'background', file)}
            currentImageUrl={config.missionClient?.background || ''}
          />
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
            รูปพื้นหลังหน้ามิชชัน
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
                color={config.missionClient.nav_color}
                onChange={(color) => onConfigChange('missionClient', 'nav_color', color)}
                label="สีแถบนำทาง"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <ColorPicker
                color={config.missionClient.nav_text_color}
                onChange={(color) => onConfigChange('missionClient', 'nav_text_color', color)}
                label="สีข้อความแถบนำทาง"
              />
            </Grid>
          </Grid>

          <Divider sx={{ my: 3 }} />

          {/* Button Settings */}
          <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'success.main', mb: 2 }}>
            <i className='tabler-click' style={{ marginRight: 8 }} />
            การตั้งค่าปุ่ม
          </Typography>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="ข้อความปุ่ม"
                value={config.missionClient.button_text}
                onChange={(e) => onConfigChange('missionClient', 'button_text', e.target.value)}
                margin="dense"
                size="small"
                helperText="ข้อความที่แสดงบนปุ่ม"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="URL ปุ่ม"
                value={config.missionClient.button_text_url}
                onChange={(e) => onConfigChange('missionClient', 'button_text_url', e.target.value)}
                margin="dense"
                size="small"
                helperText="ลิงก์ที่จะเปิดเมื่อคลิกปุ่ม"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <ColorPicker
                color={config.missionClient.button_text_color}
                onChange={(color) => onConfigChange('missionClient', 'button_text_color', color)}
                label="สีข้อความปุ่ม"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <ColorPicker
                color={config.missionClient.button_text_gradient_start}
                onChange={(color) => onConfigChange('missionClient', 'button_text_gradient_start', color)}
                label="สีเริ่มต้นปุ่ม"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <ColorPicker
                color={config.missionClient.button_text_gradient_end}
                onChange={(color) => onConfigChange('missionClient', 'button_text_gradient_end', color)}
                label="สีสิ้นสุดปุ่ม"
              />
            </Grid>
          </Grid>

          <Divider sx={{ my: 3 }} />

          {/* Username Settings */}
          <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'warning.main', mb: 2 }}>
            <i className='tabler-user' style={{ marginRight: 8 }} />
            การตั้งค่าชื่อผู้ใช้
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="ข้อความชื่อผู้ใช้"
                value={config.missionClient.username_text}
                onChange={(e) => onConfigChange('missionClient', 'username_text', e.target.value)}
                margin="dense"
                size="small"
                helperText="ข้อความแสดงข้างชื่อผู้ใช้"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <ColorPicker
                color={config.missionClient.username_text_color}
                onChange={(color) => onConfigChange('missionClient', 'username_text_color', color)}
                label="สีข้อความชื่อผู้ใช้"
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />

      {/* Tier Settings */}
      <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600, color: 'error.main', mb: 3 }}>
        <i className='tabler-layers-subtract' style={{ marginRight: 8 }} />
        การตั้งค่า Tier
      </Typography>

      {config.missionClient?.tiers?.map((tier, index) => (
        <Box key={index} sx={{ mb: 4, p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
          <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
            <i className={getTierIcon(index)} style={{ marginRight: 8 }} />
            Tier {index + 1}
          </Typography>

          <Grid container spacing={3}>
            {/* Tier Icon */}
            <Grid item xs={12} md={3}>
              <FileUpload
                onFileSelected={(file) => onFileSelected(`missionClient.tiers.${index}`, 'icon', file)}
                currentImageUrl={tier.icon || ''}
              />
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                ไอคอน Tier {index + 1}
              </Typography>
            </Grid>

            {/* Background Settings */}
            <Grid item xs={12} md={9}>
              <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'primary.main', mb: 2 }}>
                <i className='tabler-palette' style={{ marginRight: 8 }} />
                พื้นหลังและสีข้อความ
              </Typography>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6} md={3}>
                  <ColorPicker
                    color={tier.bg_gradient_start || ''}
                    onChange={(color) => onTierChange(index, 'bg_gradient_start', color)}
                    label="สีเริ่มต้นพื้นหลัง"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <ColorPicker
                    color={tier.bg_gradient_end || ''}
                    onChange={(color) => onTierChange(index, 'bg_gradient_end', color)}
                    label="สีสิ้นสุดพื้นหลัง"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <ColorPicker
                    color={tier.text_color || ''}
                    onChange={(color) => onTierChange(index, 'text_color', color)}
                    label="สีข้อความ"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <ColorPicker
                    color={tier.color_toggle || ''}
                    onChange={(color) => onTierChange(index, 'color_toggle', color)}
                    label="สี Toggle"
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 2 }} />

              {/* Label Settings */}
              <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'secondary.main', mb: 2 }}>
                <i className='tabler-tag' style={{ marginRight: 8 }} />
                การตั้งค่าป้าย
              </Typography>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6}>
                  <ColorPicker
                    color={tier.bg_label || ''}
                    onChange={(color) => onTierChange(index, 'bg_label', color)}
                    label="สีพื้นหลังป้าย"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <ColorPicker
                    color={tier.text_label_color || ''}
                    onChange={(color) => onTierChange(index, 'text_label_color', color)}
                    label="สีข้อความป้าย"
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 2 }} />

              {/* Progress Bar Settings */}
              <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'success.main', mb: 2 }}>
                <i className='tabler-progress' style={{ marginRight: 8 }} />
                แถบความคืบหน้า
              </Typography>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6}>
                  <ColorPicker
                    color={tier.progress_bar_color || ''}
                    onChange={(color) => onTierChange(index, 'progress_bar_color', color)}
                    label="สีแถบความคืบหน้า"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <ColorPicker
                    color={tier.progress_text_color || ''}
                    onChange={(color) => onTierChange(index, 'progress_text_color', color)}
                    label="สีข้อความความคืบหน้า"
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 2 }} />

              {/* Box Settings */}
              <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'warning.main', mb: 2 }}>
                <i className='tabler-box' style={{ marginRight: 8 }} />
                กล่องข้อมูล
              </Typography>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6}>
                  <ColorPicker
                    color={tier.box_gradient_start || ''}
                    onChange={(color) => onTierChange(index, 'box_gradient_start', color)}
                    label="สีเริ่มต้นกล่อง"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <ColorPicker
                    color={tier.box_gradient_end || ''}
                    onChange={(color) => onTierChange(index, 'box_gradient_end', color)}
                    label="สีสิ้นสุดกล่อง"
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 2 }} />

              {/* Button Settings */}
              <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'info.main', mb: 2 }}>
                <i className='tabler-button' style={{ marginRight: 8 }} />
                ปุ่มปกติ
              </Typography>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={4}>
                  <ColorPicker
                    color={tier.button_gradient_start || ''}
                    onChange={(color) => onTierChange(index, 'button_gradient_start', color)}
                    label="สีเริ่มต้นปุ่ม"
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <ColorPicker
                    color={tier.button_gradient_end || ''}
                    onChange={(color) => onTierChange(index, 'button_gradient_end', color)}
                    label="สีสิ้นสุดปุ่ม"
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <ColorPicker
                    color={tier.button_text_color || ''}
                    onChange={(color) => onTierChange(index, 'button_text_color', color)}
                    label="สีข้อความปุ่ม"
                  />
                </Grid>
              </Grid>

              {/* Active Button Settings */}
              <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'error.main', mb: 2 }}>
                <i className='tabler-button-off' style={{ marginRight: 8 }} />
                ปุ่มที่เลือก (Active)
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <ColorPicker
                    color={tier.active_button_gradient_start || ''}
                    onChange={(color) => onTierChange(index, 'active_button_gradient_start', color)}
                    label="สีเริ่มต้นปุ่มที่เลือก"
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <ColorPicker
                    color={tier.active_button_gradient_end || ''}
                    onChange={(color) => onTierChange(index, 'active_button_gradient_end', color)}
                    label="สีสิ้นสุดปุ่มที่เลือก"
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <ColorPicker
                    color={tier.active_button_text_color || ''}
                    onChange={(color) => onTierChange(index, 'active_button_text_color', color)}
                    label="สีข้อความปุ่มที่เลือก"
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
      ))}
    </>
  );
};

export default MissionClientSection;
