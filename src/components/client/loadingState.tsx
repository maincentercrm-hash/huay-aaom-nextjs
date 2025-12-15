'use client'

import React from 'react';

import LogoSite from '../global/logoSite';
import { useConfig } from "../context/configContext";


const LoadingState = () => {

  const { config } = useConfig();

  const backgroundImageUrl = config?.siteTemplate?.phoneNumberConfirm.background

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center p-4"
      style={{ backgroundImage: `url('${backgroundImageUrl}')` }}
    >
      <div className='text-center m-auto max-w-[100px]'>
        <LogoSite />
        <p>กำลังโหลด...</p>
      </div>
    </div>
  );
};

export default LoadingState;
