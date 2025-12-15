'use client'
import { useEffect, useState } from "react";

import BodyClient from "@/components/client/bodyClient";
import FooterClient from "@/components/client/footerClient";
import HeaderMainClient from "@/components/client/headerMainClient";
import { useConfig } from "../context/configContext";
import PhoneNumberForm from "@/components/client/PhoneNumberForm";
import { useProcessingMission } from "@/actions/useProcessingMission";
import LoadingState from "./loadingState";

const MainClient = () => {
  const { config, userProfile, liffError, sendProfileToBackend, checkPhoneNumber, updatePhoneNumber, isLoggedIn } = useConfig();
  const [needPhoneNumber, setNeedPhoneNumber] = useState<boolean>(false);
  const [isProfileReady, setIsProfileReady] = useState<boolean>(false);

  useEffect(() => {
    // console.log('MainClient: Component mounted');

    return () => console.log('MainClient: Component will unmount');
  }, []);

  useEffect(() => {
    //  console.log('MainClient: isLoggedIn changed:', isLoggedIn);
    // console.log('MainClient: userProfile:', userProfile);

    if (isLoggedIn && userProfile) {
      //  console.log('MainClient: Setting isProfileReady to true');
      setIsProfileReady(true);
    }
  }, [isLoggedIn, userProfile]);

  const { data: mission, isLoading } = useProcessingMission(isProfileReady ? userProfile?.userId : undefined);

  useEffect(() => {
    if (liffError) {
      console.error('MainClient: LIFF error:', liffError);
    }
  }, [liffError]);

  useEffect(() => {
    const checkUserProfile = async () => {
      // console.log('MainClient: Checking user profile');

      if (userProfile) {
        // console.log('MainClient: Sending profile to backend');
        await sendProfileToBackend(userProfile);

        // console.log('MainClient: Send profile result:', result);

        //console.log('MainClient: Checking phone number');
        const { hasPhoneNumber } = await checkPhoneNumber(userProfile.userId);

        // console.log('MainClient: Has phone number:', hasPhoneNumber);

        setNeedPhoneNumber(!hasPhoneNumber);
      }
    };

    if (isProfileReady) {
      checkUserProfile();
    }
  }, [isProfileReady, userProfile, sendProfileToBackend, checkPhoneNumber]);

  const handlePhoneNumberSubmit = async (phoneNumber: string): Promise<{ success: boolean; line_sync_url?: string }> => {
    if (userProfile) {
      //console.log("Submitting phone number:", phoneNumber);
      const result = await updatePhoneNumber(userProfile.userId, phoneNumber);

      // console.log("Update phone number result:", result);

      if (result.success) {
        //  console.log("Phone number updated successfully");
        setNeedPhoneNumber(false);
      } else if (result.line_sync_url) {
        console.log("LINE sync URL received:", result.line_sync_url);
      } else {
        console.error("Error updating phone number");
      }

      return result;
    }


    return { success: false };
  };

  //console.log('MainClient: Rendering. isLoggedIn:', isLoggedIn, 'needPhoneNumber:', needPhoneNumber, 'isLoading:', isLoading, 'isProfileReady:', isProfileReady);

  if (!isLoggedIn) {
    //  console.log('MainClient: Not logged in, showing LoadingState');

    return <LoadingState />;
  }

  if (needPhoneNumber) {
    //console.log('MainClient: Needs phone number, showing PhoneNumberForm');

    return <PhoneNumberForm onSubmit={handlePhoneNumberSubmit} />;
  }

  if (liffError) {
    //console.log('MainClient: LIFF error, returning null');

    return null;
  }

  if (isLoading || !isProfileReady) {
    //console.log('MainClient: Still loading or profile not ready, showing LoadingState');

    return <LoadingState />;
  }

  //  console.log('MainClient: Rendering main content');
  const backgroundImageUrl = config?.siteTemplate?.mainClient.background;
  const nav_text_color = config?.siteTemplate?.mainClient.nav_text_color;

  return (
    <div className="bg-cover pb-[40px] h-full" style={{ backgroundImage: `url('${backgroundImageUrl}')` }}>
      <HeaderMainClient nav_text_color={nav_text_color} title={config?.siteTemplate?.project_name} slogan={config?.siteTemplate?.slogan} />
      <BodyClient mission={mission} config={config || undefined} />
      {/*

*/}
      <FooterClient userId={userProfile?.userId} config={config || undefined} />
      {mission && <div>{/* แสดงข้อมูล mission */}</div>}
    </div>
  );
}

export default MainClient;
