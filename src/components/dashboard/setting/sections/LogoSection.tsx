'use client'

import React from 'react';

import { TextField, Grid } from '@mui/material';

import type { SiteTemplateConfig } from '@/types/administrator/configTypes';
import FileUpload from '../fileUpload';

interface LogoSectionProps {
  config: SiteTemplateConfig;
  onConfigChange: (field: keyof SiteTemplateConfig, nestedField: string, value: string) => void;
  onFileSelected: (section: string, field: string, file: File | null) => void;
}

const LogoSection: React.FC<LogoSectionProps> = ({
  config,
  onConfigChange,
  onFileSelected
}) => {
  return (
    <>


      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <FileUpload
            onFileSelected={(file) => onFileSelected('logo', '', file)}
            currentImageUrl={config.logo}
          />
        </Grid>

        <Grid item xs={12} md={8}>
          <TextField
            fullWidth
            label="ชื่อโปรเจค"
            value={config.project_name}
            onChange={(e) => onConfigChange('project_name', '', e.target.value)}
            margin="dense"
            size="small"
            helperText="ชื่อโปรเจคที่จะแสดงในเว็บไซต์"
          />
          <TextField
            fullWidth
            label="สโลแกน"
            value={config.slogan}
            onChange={(e) => onConfigChange('slogan', '', e.target.value)}
            margin="dense"
            size="small"
            helperText="ข้อความสโลแกนของโปรเจค"
          />
        </Grid>
      </Grid>
    </>
  );
};

export default LogoSection;
