'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

import { liff } from '@line/liff';

interface LiffProfile {
  userId: string;
  displayName: string;
  pictureUrl?: string;
  statusMessage?: string;
  phone_number?: string;
}

export function useLiff(liffId: string) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfile] = useState<LiffProfile | null>(null);
  const [liffError, setLiffError] = useState<string | null>(null);
  const isInitialized = useRef(false);

  const initializeLiff = useCallback(async () => {
    if (isInitialized.current) return;

    try {
      await liff.init({ liffId });
      console.log("LIFF initialized successfully");
      isInitialized.current = true;

      if (liff.isLoggedIn()) {
        setIsLoggedIn(true);
        await fetchUserProfile();
      } else {
        console.log("User not logged in, attempting auto-login");
        await autoLogin();
      }
    } catch (error) {
      console.error('LIFF initialization failed:', error);
      setLiffError('LIFF initialization failed. Please try again.');
    }
  }, [liffId]);

  const fetchUserProfile = async () => {
    try {
      const profile = await liff.getProfile();
      const updatedProfile = await sendProfileToBackend(profile);

      setUserProfile(updatedProfile);
    } catch (profileError) {
      console.error('Error getting profile:', profileError);
      setLiffError('Failed to get user profile. Please try logging in again.');
    }
  };

  const autoLogin = async () => {
    try {
      await liff.login();
      setIsLoggedIn(true);
      await fetchUserProfile();
    } catch (loginError) {
      console.error('Auto-login failed:', loginError);
      setLiffError('Auto-login failed. Please try manual login.');
    }
  };

  useEffect(() => {
    if (liffId && !isInitialized.current) {
      initializeLiff();
    } else if (!liffId) {
      setLiffError('LIFF ID is missing');
    }
  }, [liffId, initializeLiff]);

  const logout = () => {
    if (liff.isLoggedIn()) {
      liff.logout();
      setIsLoggedIn(false);
      setUserProfile(null);
      isInitialized.current = false;
    }
  };

  async function sendProfileToBackend(profile: LiffProfile) {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/clients`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profile),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();

      return {
        userId: data.client.userId,
        displayName: data.client.displayName,
        pictureUrl: data.client.pictureUrl,
        statusMessage: data.client.statusMessage,
        phone_number: data.client.phoneNumber
      };
    } catch (error) {
      console.error('Error sending profile to backend:', error);
      throw error;
    }
  }

  async function checkPhoneNumber(userId: string) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/clients/${userId}/check-phone`);


    return response.json();
  }

  async function updatePhoneNumber(userId: string, phoneNumber: string) {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/clients/${userId}/update-phone`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone_number: phoneNumber }),
      });

      const data = await response.json();

      if (response.ok) {
        setUserProfile(prev => prev ? { ...prev, phone_number: phoneNumber } : null);
      }

      return { success: response.ok, ...data };
    } catch (error) {
      console.error('Error updating phone number:', error);

      return { success: false, error: 'Network error' };
    }
  }

  return {
    isLoggedIn,
    userProfile,
    liffError,
    sendProfileToBackend,
    checkPhoneNumber,
    updatePhoneNumber,
    logout,
    liff
  };
}
