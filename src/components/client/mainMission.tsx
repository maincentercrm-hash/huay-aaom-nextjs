'use client'

import { useEffect, useState } from "react";

//import FooterClient from "@/components/client/footerClient";

import { useConfig } from "../context/configContext";
import { useLiff } from "@/actions/useLiff";
import PhoneNumberForm from "./PhoneNumberForm";
import NavClient from "./navClient";
import BodyMission from "./bodyMission";
import LogoSite from "../global/logoSite";
import FooterClient from "./footerClient";


const MainMission = () => {
  const { config } = useConfig();
  const { userProfile, liffError, sendProfileToBackend, checkPhoneNumber, updatePhoneNumber } = useLiff(config?.liff_id || '');
  const [needPhoneNumber, setNeedPhoneNumber] = useState<boolean>(false);

  useEffect(() => {
    if (liffError) {
      console.error('LIFF error:', liffError);
    }
  }, [liffError]);

  useEffect(() => {
    const checkUserProfile = async () => {
      if (userProfile) {
        const result = await sendProfileToBackend(userProfile);

        console.log('Send profile result:', result);
        const { hasPhoneNumber } = await checkPhoneNumber(userProfile.userId);

        setNeedPhoneNumber(!hasPhoneNumber);
      }
    };

    checkUserProfile();
  }, [userProfile]);

  const handlePhoneNumberSubmit = async (phoneNumber: string) => {
    if (userProfile) {
      try {
        await updatePhoneNumber(userProfile.userId, phoneNumber);
        setNeedPhoneNumber(false);

        return { success: true };
      } catch (error) {
        console.error('Error updating phone number:', error);

        return { success: false, error: 'Failed to update phone number' };
      }
    }


    return { success: false, error: 'User profile not found' };
  };

  if (needPhoneNumber) {
    return <PhoneNumberForm onSubmit={handlePhoneNumberSubmit} />;
  }

  const backgroundImageUrl = config?.siteTemplate?.missionClient.background;
  const nav_color = config?.siteTemplate?.missionClient.nav_color;
  const nav_text_color = config?.siteTemplate?.missionClient.nav_text_color;


  return (
    <div className="bg-cover pb-[40px] h-full" style={{ backgroundImage: `url('${backgroundImageUrl}')` }}>

      <NavClient nav_color={nav_color} nav_text_color={nav_text_color} title={"ภารกิจ"} url={"/"} userId={userProfile?.userId} />
      <div className="max-w-[120px] mx-auto">
        <LogoSite />
      </div>

      {userProfile?.phone_number &&
        <div className="text-center mt-2 mb-4 font-bold text-2xl" style={{ color: config?.siteTemplate?.missionClient.username_text_color }}>
          <p>{config?.siteTemplate?.missionClient.username_text} {userProfile?.phone_number}</p>
        </div>
      }

      <BodyMission />
      <FooterClient userId={userProfile?.userId} config={config || undefined} />
      {liffError && <div className="error">{liffError}</div>}
    </div>
  );
}

export default MainMission;
