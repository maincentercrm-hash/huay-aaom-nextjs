'use client'

import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';

import type { Profile } from '@liff/get-profile';

import { useLiff } from "@/actions/useLiff";
import type { Config } from "@/types/administrator/configTypes";

interface ConfigContextType {
  config: Config | null;
  userProfile: Profile | null;
  liffError: string | null;
  isLoggedIn: boolean;
  sendProfileToBackend: (profile: Profile) => Promise<any>;
  checkPhoneNumber: (userId: string) => Promise<{ hasPhoneNumber: boolean }>;
  updatePhoneNumber: (userId: string, phoneNumber: string) => Promise<{ success: boolean; line_sync_url?: string }>;
}

const ConfigContext = createContext<ConfigContextType | null>(null);

export function useConfig(): ConfigContextType {
  const context = useContext(ConfigContext);

  if (context === null) {
    throw new Error('useConfig must be used within a ConfigProvider');
  }


  return context;
}

export function ConfigProvider({ children, value }: { children: ReactNode; value: Config | null }) {
  const {
    userProfile: liffUserProfile,
    liffError,
    sendProfileToBackend,
    checkPhoneNumber,
    updatePhoneNumber: liffUpdatePhoneNumber,
    isLoggedIn
  } = useLiff(value?.liff_id || '');

  const [userProfile, setUserProfile] = useState<Profile | null>(null);

  useEffect(() => {
    if (liffUserProfile) {
      setUserProfile(liffUserProfile);
    }
  }, [liffUserProfile]);

  const handleUpdatePhoneNumber = async (userId: string, phoneNumber: string): Promise<{ success: boolean; line_sync_url?: string; message?: string }> => {
    try {
      const result = await liffUpdatePhoneNumber(userId, phoneNumber);

      // console.log("API response:", result);  // Log the entire response

      if (typeof result === 'object') {
        if ('success' in result) {
          return result as { success: boolean; line_sync_url?: string; message?: string };
        } else if ('line_sync_url' in result) {
          return { success: false, line_sync_url: result.line_sync_url as string };
        }
      }

      // If we reach here, the response format is unexpected
      console.error("Unexpected response format:", result);

      return { success: false, message: "Unexpected response from server" };
    } catch (error) {
      console.error("Error updating phone number:", error);

      return { success: false, message: "Error updating phone number" };
    }
  };

  const contextValue: ConfigContextType = {
    config: value,
    userProfile,
    liffError,
    sendProfileToBackend,
    checkPhoneNumber,
    updatePhoneNumber: handleUpdatePhoneNumber,
    isLoggedIn
  };

  return (
    <ConfigContext.Provider value={contextValue}>
      {children}
    </ConfigContext.Provider>
  );
}
