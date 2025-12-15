import { useState } from 'react';

import type { Config, FlexMessages, SiteTemplateConfig, TierDetail } from '@/types/administrator/configTypes';



export const useConfig = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleApiError = (err: unknown, defaultMessage: string) => {
    if (err instanceof Error) {
      setError(err.message);
    } else {
      setError(defaultMessage);
    }
  };

  const saveConfig = async (config: Config): Promise<Config | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/config`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(config),
      });

      if (!response.ok) {
        const errorText = await response.text();

        throw new Error(`Failed to save config: ${errorText}`);
      }

      const savedConfig: Config = await response.json();

      console.log('Config saved:', savedConfig);

      return savedConfig;
    } catch (err) {
      console.error("Error in saveConfig:", err);
      handleApiError(err, 'An error occurred while saving the config');

      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const getConfig = async (): Promise<Config | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/config`);

      if (response.status === 404) {
        return null;
      }

      if (!response.ok) {
        throw new Error('Failed to fetch config');
      }

      const config: Config = await response.json();


      return config;
    } catch (err) {
      handleApiError(err, 'An error occurred while fetching the config');

      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const updateTierSettings = async (tiers: TierDetail[]): Promise<Config | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/config/tiers`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ tiers }),
      });

      if (!response.ok) {
        throw new Error('Failed to update tier settings');
      }

      const updatedConfig: Config = await response.json();

      console.log('Tier settings updated:', updatedConfig);

      return updatedConfig;
    } catch (err) {
      handleApiError(err, 'An error occurred while updating tier settings');

      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const updateFlexMessageSettings = async (flexMessages: FlexMessages): Promise<Config | null> => {
    setIsLoading(true);
    setError(null);

    try {
      console.log("Sending flex messages to backend:", flexMessages);

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/config/flex-messages`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ flexMessages }),
      });

      if (!response.ok) {
        const errorText = await response.text();

        throw new Error(`Failed to update flex message settings: ${errorText}`);
      }

      const updatedConfig: Config = await response.json();

      console.log('Flex message settings updated:', updatedConfig);
      console.log("Flex messages being sent to backend:", flexMessages);

      return updatedConfig;
    } catch (err) {
      console.error("Error in updateFlexMessageSettings:", err);
      handleApiError(err, 'An error occurred while updating flex message settings');

      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const uploadImage = async (file: File, type: string): Promise<string | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData();

      formData.append('image', file);
      formData.append('type', type);

      console.log("Uploading image:", type, file.name);

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/config/upload-image`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();

        throw new Error(`Failed to upload image: ${errorText}`);
      }

      const result = await response.json();

      console.log("Image upload result:", result);

      return result.imageUrl;
    } catch (err) {
      console.error("Error in uploadImage:", err);
      handleApiError(err, 'An error occurred while uploading the image');

      return null;
    } finally {
      setIsLoading(false);
    }
  };



  const updateSiteTemplateConfig = async (siteTemplate: SiteTemplateConfig): Promise<Config | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/config/site-template`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ siteTemplate }),
      });

      if (!response.ok) {
        const errorText = await response.text();

        throw new Error(`Failed to update site template settings: ${errorText}`);
      }

      const updatedConfig: Config = await response.json();

      console.log('Site template settings updated:', updatedConfig);

      return updatedConfig;
    } catch (err) {
      console.error("Error in updateSiteTemplateConfig:", err);
      handleApiError(err, 'An error occurred while updating site template settings');

      return null;
    } finally {
      setIsLoading(false);
    }
  };


  return {
    getConfig,
    saveConfig,
    updateTierSettings,
    updateFlexMessageSettings,
    uploadImage,
    updateSiteTemplateConfig,
    isLoading,
    error,
  };
};
