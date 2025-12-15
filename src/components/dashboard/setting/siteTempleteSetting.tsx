'use client'

import React, { useState, useEffect } from 'react';

import { Accordion, AccordionSummary, AccordionDetails, Button, Typography, Box, Snackbar } from '@mui/material';

import { useConfig } from '@/actions/useConfig';
import type { ContactConfig, SiteTemplateConfig } from '@/types/administrator/configTypes';

// Section Components
import LogoSection from './sections/LogoSection';
import PhoneConfirmSection from './sections/PhoneConfirmSection';
import MainClientSection from './sections/MainClientSection';
import SliderSection from './sections/SliderSection';
import MissionClientSection from './sections/MissionClientSection';
import HistoryClientSection from './sections/HistoryClientSection';
import RestartMissionSection from './sections/RestartMissionSection';
import ConditionSection from './sections/ConditionSection';
import ContactSection from './sections/ContactSection';

const SiteTemplateSetting: React.FC = () => {
  // Remove tab state since we're using accordions now

  const createTier = () => ({
    icon: '',
    bg_gradient_start: '',
    bg_gradient_end: '',
    bg_label: '',
    text_label_color: '',
    button_gradient_start: '',
    button_gradient_end: '',
    button_text_color: '',
    active_button_gradient_start: '',
    active_button_gradient_end: '',
    active_button_text_color: '',
    text_color: '',
    progress_bar_color: '',
    progress_text_color: '',
    box_gradient_start: '',
    box_gradient_end: '',
    color_toggle: '',
  });

  const [config, setConfig] = useState<SiteTemplateConfig>({
    logo: '',
    project_name: '',
    slogan: '',
    phoneNumberConfirm: { background: '' },
    mainClient: {
      background: '',
      nav_color: '',
      nav_text_color: '',
      button_get_text: '',
      button_get_gradient_start: '',
      button_get_gradient_end: '',
      button_get_text_color: '',
      button_next_text: '',
      button_next_gradient_start: '',
      button_next_gradient_end: '',
      button_next_text_color: '',
    },
    slider: { images: [] },
    missionClient: {
      background: '',
      nav_color: '',
      nav_text_color: '',
      button_text: '',
      button_text_color: '',
      button_text_gradient_start: '',
      button_text_gradient_end: '',
      button_text_url: '',
      username_text: '',
      username_text_color: '',
      tiers: [createTier(), createTier(), createTier()],
    },
    historyClient: {
      title: '',
      subtitle: '',
      color_title: '',
      color_subtitle: '',
      color_toggle: '',
      box_gradient_start: '',
      box_gradient_end: '',
    },
    restartMission: { icon: '', title: '', subtitle: '', buttonTitle: '' },
    condition: {
      items: [], // ต้องแน่ใจว่าถูกกำหนดเป็น array ว่าง
      box_gradient_start: '',
      box_gradient_end: ''
    },
    contact: {
      items: []
    },
  });

  const [selectedFiles, setSelectedFiles] = useState<Record<string, File | null>>({});
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const { getConfig, saveConfig, uploadImage, isLoading, error } = useConfig();

  useEffect(() => {
    const fetchConfig = async () => {
      const config = await getConfig();

      if (config && config.siteTemplate) {
        setConfig({
          ...config.siteTemplate,
          condition: {
            ...config.siteTemplate.condition,
            items: Array.isArray(config.siteTemplate.condition?.items)
              ? config.siteTemplate.condition.items
              : []
          }
        });
      }
    };

    fetchConfig();
  }, []);

  // Remove handleChange since we don't need it for accordions

  const handleConfigChange = (field: keyof SiteTemplateConfig, nestedField: string, value: string) => {
    setConfig((prev: SiteTemplateConfig) => {
      if (nestedField) {
        return {
          ...prev,
          [field]: {
            ...(prev[field] as object),
            [nestedField]: value
          }
        };
      } else {
        return {
          ...prev,
          [field]: value
        };
      }
    });
  };

  const handleSliderChange = (index: number, field: 'url' | 'link', value: string) => {
    setConfig(prev => ({
      ...prev,
      slider: {
        images: prev.slider.images.map((img, i) =>
          i === index ? { ...img, [field]: value } : img
        )
      }
    }));
  };

  const handleAddSlider = () => {
    setConfig(prev => ({
      ...prev,
      slider: {
        images: [...(prev.slider?.images ?? []), { url: '', link: '' }]
      }
    }));
  };

  const handleRemoveSlider = (index: number) => {
    setConfig(prev => ({
      ...prev,
      slider: {
        images: prev.slider.images.filter((_, i) => i !== index)
      }
    }));
  };

  const handleFileSelected = (section: string, field: string, file: File | null) => {
    setSelectedFiles(prev => ({
      ...prev,
      [`${section}.${field}`]: file
    }));
  };

  const handleTierChange = (index: number, field: keyof SiteTemplateConfig['missionClient']['tiers'][0], value: string) => {
    setConfig(prev => ({
      ...prev,
      missionClient: {
        ...prev.missionClient,
        tiers: prev.missionClient.tiers.map((tier, i) =>
          i === index ? { ...tier, [field]: value } : tier
        )
      }
    }));
  };


  const handleAddCondition = () => {
    setConfig(prev => ({
      ...prev,
      condition: {
        ...prev.condition,
        items: Array.isArray(prev.condition?.items)
          ? [...prev.condition.items, '']
          : [''] // ถ้า items ไม่ใช่ array หรือเป็น undefined ให้สร้าง array ใหม่ที่มีสตริงว่างเปล่าเป็นสมาชิกแรก
      }
    }));
  };

  const handleRemoveCondition = (index: number) => {
    setConfig(prev => ({
      ...prev,
      condition: {
        ...prev.condition,
        items: prev.condition.items.filter((_, i) => i !== index)
      }
    }));
  };

  const handleConditionChange = (index: number, value: string) => {
    setConfig(prev => ({
      ...prev,
      condition: {
        ...prev.condition,
        items: prev.condition.items.map((item, i) => i === index ? value : item)
      }
    }));
  };

  const handleAddContact = () => {
    setConfig(prev => ({
      ...prev,
      contact: {
        items: [...(prev.contact?.items || []), { icon: '', title: '', url: '' }]
      }
    }));
  };

  const handleRemoveContact = (index: number) => {
    setConfig(prev => ({
      ...prev,
      contact: {
        items: (prev.contact?.items || []).filter((_, i) => i !== index)
      }
    }));
  };

  const handleContactChange = (index: number, field: keyof ContactConfig, value: string) => {
    setConfig(prev => ({
      ...prev,
      contact: {
        items: (prev.contact?.items || []).map((item, i) =>
          i === index ? { ...item, [field]: value } : item
        )
      }
    }));
  };

  const handleSaveConfig = async () => {
    try {
      setSnackbarMessage('Saving configuration...');
      setSnackbarOpen(true);

      const updatedSiteTemplate = { ...config };

      // Upload images first
      for (const [key, file] of Object.entries(selectedFiles)) {
        if (file) {
          const [section, field, index] = key.split('.');

          console.log(`Uploading image for ${section}.${field}${index ? '.' + index : ''}`);
          const imageUrl = await uploadImage(file, `siteTemplate.${section}`);

          if (imageUrl) {
            console.log(`Image uploaded successfully: ${imageUrl}`);

            if (section === 'logo') {
              updatedSiteTemplate.logo = imageUrl;
            } else if (section === 'slider' && field === 'images') {
              updatedSiteTemplate.slider.images[Number(index)].url = imageUrl;
            } else if (section === 'missionClient' && field === 'tiers') {
              updatedSiteTemplate.missionClient.tiers[Number(index)].icon = imageUrl;
            } else if (section === 'phoneNumberConfirm' && field === 'background') {
              updatedSiteTemplate.phoneNumberConfirm.background = imageUrl;
            } else if (section === 'mainClient' && field === 'background') {
              updatedSiteTemplate.mainClient.background = imageUrl;
            } else if (section === 'restartMission' && field === 'icon') {
              updatedSiteTemplate.restartMission.icon = imageUrl;
            } else if (section === 'contact' && field === 'items') {
              updatedSiteTemplate.contact.items[Number(index)].icon = imageUrl;
            } else {
              console.warn(`Unexpected image upload for ${section}.${field}`);
            }
          } else {
            console.error(`Failed to upload image for ${section}.${field}${index ? '.' + index : ''}`);
          }
        }
      }

      console.log('Fetching current config...');
      const currentConfig = await getConfig();

      if (!currentConfig) {
        throw new Error('Failed to fetch current configuration');
      }

      console.log('Saving updated config...');

      const savedConfig = await saveConfig({
        ...currentConfig,
        siteTemplate: updatedSiteTemplate
      });

      if (!savedConfig) {
        throw new Error('Failed to save site template configuration');
      }

      console.log('Configuration saved successfully');
      setSnackbarMessage('Site template configuration saved successfully');
      setSnackbarOpen(true);
      setSelectedFiles({});

      // Optionally, update the local state with the saved configuration
      if (savedConfig.siteTemplate) {
        setConfig(savedConfig.siteTemplate);
      } else {
        console.warn('Saved configuration does not contain siteTemplate');
      }

    } catch (error) {
      console.error("Error saving config:", error);
      setSnackbarMessage(`Failed to save site template configuration: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setSnackbarOpen(true);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  if (isLoading) return <Typography>Loading...</Typography>;
  if (error) return <Typography>Error: {error}</Typography>;

  const getSectionIcon = (section: string) => {
    const icons = {
      logo: 'tabler-photo',
      phoneConfirm: 'tabler-device-mobile',
      mainClient: 'tabler-layout-dashboard',
      slider: 'tabler-carousel-horizontal',
      missionClient: 'tabler-target',
      historyClient: 'tabler-history',
      restartMission: 'tabler-refresh',
      condition: 'tabler-list-check',
      contact: 'tabler-address-book'
    };


    return icons[section as keyof typeof icons] || 'tabler-settings';
  };

  const getSectionTitle = (section: string) => {
    const titles = {
      logo: 'โลโก้และข้อมูลพื้นฐาน',
      phoneConfirm: 'หน้ายืนยันเบอร์โทรศัพท์',
      mainClient: 'หน้าหลักลูกค้า',
      slider: 'รูปภาพสไลเดอร์',
      missionClient: 'หน้ามิชชันลูกค้า',
      historyClient: 'หน้าประวัติลูกค้า',
      restartMission: 'หน้าเริ่มมิชชันใหม่',
      condition: 'เงื่อนไขการใช้งาน',
      contact: 'ช่องทางติดต่อ'
    };


    return titles[section as keyof typeof titles] || section;
  };

  return (
    <Box>
      {/* Logo Section */}
      <Accordion>
        <AccordionSummary
          expandIcon={<i className='tabler-chevron-down' />}
          aria-controls="logo-content"
          id="logo-header"
        >
          <Typography variant="h6">
            <i className={getSectionIcon('logo')} style={{ marginRight: 8 }} />
            {getSectionTitle('logo')}
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <LogoSection
            config={config}
            onConfigChange={handleConfigChange}
            onFileSelected={handleFileSelected}
          />
        </AccordionDetails>
      </Accordion>

      {/* Phone Confirm Section */}
      <Accordion>
        <AccordionSummary
          expandIcon={<i className='tabler-chevron-down' />}
          aria-controls="phone-confirm-content"
          id="phone-confirm-header"
        >
          <Typography variant="h6">
            <i className={getSectionIcon('phoneConfirm')} style={{ marginRight: 8 }} />
            {getSectionTitle('phoneConfirm')}
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <PhoneConfirmSection
            config={config}
            onFileSelected={handleFileSelected}
          />
        </AccordionDetails>
      </Accordion>

      {/* Main Client Section */}
      <Accordion>
        <AccordionSummary
          expandIcon={<i className='tabler-chevron-down' />}
          aria-controls="main-client-content"
          id="main-client-header"
        >
          <Typography variant="h6">
            <i className={getSectionIcon('mainClient')} style={{ marginRight: 8 }} />
            {getSectionTitle('mainClient')}
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <MainClientSection
            config={config}
            onConfigChange={handleConfigChange}
            onFileSelected={handleFileSelected}
          />
        </AccordionDetails>
      </Accordion>

      {/* Slider Section */}
      <Accordion>
        <AccordionSummary
          expandIcon={<i className='tabler-chevron-down' />}
          aria-controls="slider-content"
          id="slider-header"
        >
          <Typography variant="h6">
            <i className={getSectionIcon('slider')} style={{ marginRight: 8 }} />
            {getSectionTitle('slider')}
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <SliderSection
            config={config}
            onSliderChange={handleSliderChange}
            onAddSlider={handleAddSlider}
            onRemoveSlider={handleRemoveSlider}
            onFileSelected={handleFileSelected}
          />
        </AccordionDetails>
      </Accordion>

      {/* Mission Client Section */}
      <Accordion>
        <AccordionSummary
          expandIcon={<i className='tabler-chevron-down' />}
          aria-controls="mission-client-content"
          id="mission-client-header"
        >
          <Typography variant="h6">
            <i className={getSectionIcon('missionClient')} style={{ marginRight: 8 }} />
            {getSectionTitle('missionClient')}
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <MissionClientSection
            config={config}
            onConfigChange={handleConfigChange}
            onTierChange={handleTierChange}
            onFileSelected={handleFileSelected}
          />
        </AccordionDetails>
      </Accordion>

      {/* History Client Section */}
      <Accordion>
        <AccordionSummary
          expandIcon={<i className='tabler-chevron-down' />}
          aria-controls="history-client-content"
          id="history-client-header"
        >
          <Typography variant="h6">
            <i className={getSectionIcon('historyClient')} style={{ marginRight: 8 }} />
            {getSectionTitle('historyClient')}
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <HistoryClientSection
            config={config}
            onConfigChange={handleConfigChange}
          />
        </AccordionDetails>
      </Accordion>

      {/* Restart Mission Section */}
      <Accordion>
        <AccordionSummary
          expandIcon={<i className='tabler-chevron-down' />}
          aria-controls="restart-mission-content"
          id="restart-mission-header"
        >
          <Typography variant="h6">
            <i className={getSectionIcon('restartMission')} style={{ marginRight: 8 }} />
            {getSectionTitle('restartMission')}
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <RestartMissionSection
            config={config}
            onConfigChange={handleConfigChange}
            onFileSelected={handleFileSelected}
          />
        </AccordionDetails>
      </Accordion>

      {/* Condition Section */}
      <Accordion>
        <AccordionSummary
          expandIcon={<i className='tabler-chevron-down' />}
          aria-controls="condition-content"
          id="condition-header"
        >
          <Typography variant="h6">
            <i className={getSectionIcon('condition')} style={{ marginRight: 8 }} />
            {getSectionTitle('condition')}
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <ConditionSection
            config={config}
            onConfigChange={handleConfigChange}
            onAddCondition={handleAddCondition}
            onRemoveCondition={handleRemoveCondition}
            onConditionChange={handleConditionChange}
          />
        </AccordionDetails>
      </Accordion>

      {/* Contact Section */}
      <Accordion>
        <AccordionSummary
          expandIcon={<i className='tabler-chevron-down' />}
          aria-controls="contact-content"
          id="contact-header"
        >
          <Typography variant="h6">
            <i className={getSectionIcon('contact')} style={{ marginRight: 8 }} />
            {getSectionTitle('contact')}
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <ContactSection
            config={config}
            onAddContact={handleAddContact}
            onRemoveContact={handleRemoveContact}
            onContactChange={handleContactChange}
            onFileSelected={handleFileSelected}
          />
        </AccordionDetails>
      </Accordion>

      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleSaveConfig}
          size="large"
          disabled={isLoading}
          startIcon={<i className='tabler-device-floppy' />}
        >
          บันทึกการตั้งค่า Site Template ทั้งหมด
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

export default SiteTemplateSetting;
