import { useState, useEffect } from "react";

import Link from "next/link";

import { Button } from '@mui/material';
import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import LogoSite from "../global/logoSite";
import SwiperSlider from "./swiperSlider";
import { createMission } from '@/actions/useMission';
import { useLiff } from "@/actions/useLiff";
import type { MissionApiResponse, TypesMission } from "@/types/missionTypes";
import type { Config } from "@/types/administrator/configTypes";

type PropsbodyClient = {
  mission: MissionApiResponse | undefined;
  config: Config | undefined;
}

const BodyClient = ({ mission, config }: PropsbodyClient) => {
  const queryClient = useQueryClient();
  const { userProfile } = useLiff(config?.liff_id || '');
  const [error, setError] = useState<string | null>(null);
  const [hasMission, setHasMission] = useState(false);


  //console.log('userProfile', userProfile);

  useEffect(() => {
    // Check if there's an active mission
    setHasMission(
      mission?.items?.some(item =>
        ['processing', 'pending'].includes(item.status)
      ) ?? false
    );
  }, [mission]);

  const createMissionMutation = useMutation({
    mutationFn: createMission,
    onSuccess: (newMission: TypesMission) => {
      console.log('Mission created:', newMission);
      queryClient.invalidateQueries({ queryKey: ['processingMission'] });
      setHasMission(true);
    },
    onError: (error: Error) => {
      console.error('Failed to create mission:', error);
      setError('Failed to create mission. Please try again.');
    }
  });

  const handleGetMission = () => {
    if (userProfile?.userId && userProfile?.phone_number) {
      createMissionMutation.mutate({
        userId: userProfile.userId,
        phoneNumber: userProfile.phone_number
      });
    } else {
      setError('User profile not found. Please try again.');
    }
  };

  return (
    <div className="bg-white h-auto w-full rounded-t-4xl shadow-md p-4 pb-[80px] ">
      <div className="grid grid-cols-[120px_1fr] py-4 gap-20">
        <LogoSite />
        <div className="block">
          {hasMission ? (
            <Link href="/mission" passHref>
              <Button
                variant="contained"
                style={{
                  background: `linear-gradient(to bottom, ${config?.siteTemplate?.mainClient.button_next_gradient_start}, ${config?.siteTemplate?.mainClient.button_next_gradient_end})`,
                  color: config?.siteTemplate?.mainClient.button_next_text_color
                }}
                className='m-auto border-none text-lg font-bold min-w-full rounded-full'
                endIcon={<KeyboardDoubleArrowRightIcon className="text-2xl" />}
              >
                {config?.siteTemplate?.mainClient.button_next_text}
              </Button>
            </Link>
          ) : (
            <Button
              variant='contained'
              onClick={handleGetMission}
              disabled={createMissionMutation.isPending}
              style={{
                background: `linear-gradient(to bottom, ${config?.siteTemplate?.mainClient.button_get_gradient_start}, ${config?.siteTemplate?.mainClient.button_get_gradient_end})`,
                color: config?.siteTemplate?.mainClient.button_get_text_color
              }}
              className='m-auto border-none text-lg font-bold min-w-full rounded-full'
            >
              {createMissionMutation.isPending ? 'ดำเนินการ...' : config?.siteTemplate?.mainClient.button_get_text}
            </Button>
          )}
        </div>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div
        className='p-2'
        style={{
          background: `linear-gradient(${config?.siteTemplate?.condition.box_gradient_start}, ${config?.siteTemplate?.condition.box_gradient_end})`,
          borderRadius: '8px',
          padding: '16px'
        }}
      >
        {config?.siteTemplate?.condition.items.map((item, index) => (
          <p key={index} className='mb-2'>
            {item}
          </p>
        ))}
      </div>
      {/*

*/}
      <SwiperSlider />
    </div>
  )
}

export default BodyClient;
