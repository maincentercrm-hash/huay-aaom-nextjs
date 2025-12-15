'use client'

import React from 'react';

import { Typography } from '@mui/material';

import type { SiteTemplateConfig } from '@/types/administrator/configTypes';
import FileUpload from '../fileUpload';

interface PhoneConfirmSectionProps {
  config: SiteTemplateConfig;
  onFileSelected: (section: string, field: string, file: File | null) => void;
}

const PhoneConfirmSection: React.FC<PhoneConfirmSectionProps> = ({
  config,
  onFileSelected
}) => {
  return (
    <>


      <div style={{ maxWidth: '320px' }}>
        <FileUpload
          onFileSelected={(file) => onFileSelected('phoneNumberConfirm', 'background', file)}
          currentImageUrl={config.phoneNumberConfirm.background}
        />
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
          รูปพื้นหลังสำหรับหน้ายืนยันเบอร์โทรศัพท์
        </Typography>
      </div>
    </>
  );
};

export default PhoneConfirmSection;
