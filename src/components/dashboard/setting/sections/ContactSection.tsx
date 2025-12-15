'use client'

import React from 'react';

import { TextField, Button, Typography, Grid, Box } from '@mui/material';

import type { SiteTemplateConfig, ContactConfig } from '@/types/administrator/configTypes';
import FileUpload from '../fileUpload';

interface ContactSectionProps {
  config: SiteTemplateConfig;
  onAddContact: () => void;
  onRemoveContact: (index: number) => void;
  onContactChange: (index: number, field: keyof ContactConfig, value: string) => void;
  onFileSelected: (section: string, field: string, file: File | null) => void;
}

const ContactSection: React.FC<ContactSectionProps> = ({
  config,
  onAddContact,
  onRemoveContact,
  onContactChange,
  onFileSelected
}) => {
  return (
    <>


      {config.contact?.items && config.contact.items.length > 0 ? (
        config.contact.items.map((item, index) => (
          <Box key={index} sx={{ mb: 3, p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
              <i className='tabler-phone' style={{ marginRight: 8 }} />
              ช่องทางติดต่อที่ {index + 1}
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={4}>
                <FileUpload
                  onFileSelected={(file) => onFileSelected(`contact.items.${index}`, 'icon', file)}
                  currentImageUrl={item.icon}
                />
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                  ไอคอนช่องทางติดต่อ
                </Typography>
              </Grid>

              <Grid item xs={12} md={8}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="หัวข้อ"
                      value={item.title}
                      onChange={(e) => onContactChange(index, 'title', e.target.value)}
                      margin="dense"
                      size="small"
                      helperText="ชื่อช่องทางติดต่อ (เช่น โทรศัพท์, อีเมล, Line)"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="URL/ลิงก์"
                      value={item.url}
                      onChange={(e) => onContactChange(index, 'url', e.target.value)}
                      margin="dense"
                      size="small"
                      helperText="ลิงก์หรือข้อมูลติดต่อ (เช่น tel:0812345678, mailto:email@example.com)"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      onClick={() => onRemoveContact(index)}
                      variant="outlined"
                      color="error"
                      startIcon={<i className='tabler-trash' />}
                    >
                      ลบช่องทางติดต่อนี้
                    </Button>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        ))
      ) : (
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          ยังไม่มีช่องทางติดต่อ
        </Typography>
      )}

      <Button
        onClick={onAddContact}
        variant="contained"
        color="success"
        startIcon={<i className='tabler-plus' />}
        sx={{ mt: 2 }}
      >
        เพิ่มช่องทางติดต่อใหม่
      </Button>
    </>
  );
};

export default ContactSection;
