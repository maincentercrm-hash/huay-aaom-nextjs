import React, { useCallback, useState, useEffect } from 'react';

import Link from 'next/link';

import { useQueryClient } from '@tanstack/react-query';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';

import { useProcessingMission } from '@/actions/useProcessingMission';
import { useMission } from '@/actions/useMission';
import LogoSite from '../global/logoSite';
import formatDateRange from '../global/functions/formatDateRange';
import { useLiff } from '@/actions/useLiff';
import { useConfig } from '@/components/context/configContext';
import MissionTimer from './missionTimer';
import RewardExpirationTimer from './rewardExpirationTimer';
import translateStatus from '../global/functions/translateStatus';
import ProgressBar from './progressBar';
import DialogsNewMission from './dialogNewMission';

import type { TypesMission, TypesTier, TypesLevel } from '@/types/missionTypes';

const BodyMission: React.FC = () => {
  const { config } = useConfig();
  const { userProfile } = useLiff(config?.liff_id || '');
  const queryClient = useQueryClient();
  const { data: missionData, currentBet, isLoading, isError } = useProcessingMission(userProfile?.userId);
  const { claimReward, createMission, isLoading: isMutating, error: mutationError } = useMission();
  const [claimingReward, setClaimingReward] = useState(false);
  const [expandedTiers, setExpandedTiers] = useState<{ [key: string]: boolean }>({});
  const [showNewMissionDialog, setShowNewMissionDialog] = useState(false);

  useEffect(() => {
    if (missionData && missionData.items && missionData.items.length > 0) {
      const currentMission = missionData.items[0];

      if (currentMission.status === 'failed') {
        setShowNewMissionDialog(true);
      } else {
        setShowNewMissionDialog(false);
      }
    }
  }, [missionData]);

  const refreshMission = useCallback(() => {
    if (userProfile?.userId) {
      queryClient.invalidateQueries({ queryKey: ['processingMission', userProfile.userId] });
      queryClient.invalidateQueries({ queryKey: ['messageLogs', userProfile.userId] });
    }
  }, [queryClient, userProfile?.userId]);

  const handleClaimReward = async () => {
    if (!missionData || !userProfile?.userId) return;

    try {
      setClaimingReward(true);
      const result = await claimReward(missionData.items[0]._id);

      if (result.status === 'pending' || result.status === 'Success') {
        console.log('Reward claim is being processed');
      } else {
        // กรณีที่ไม่สำเร็จแต่ไม่ใช่ error
      }

      refreshMission();
    } catch (err) {
      console.error('Failed to claim reward:', err);
    } finally {
      setClaimingReward(false);
    }
  };

  const handleRewardExpiration = useCallback(() => {
    console.log('Reward expired. Refreshing mission...');
    refreshMission();
  }, [refreshMission]);

  const toggleTierExpansion = (tierName: string) => {
    setExpandedTiers(prev => ({ ...prev, [tierName]: !prev[tierName] }));
  };

  const handleCreateNewMission = async () => {
    if (userProfile?.userId && userProfile?.phone_number) {
      try {
        await createMission({
          userId: userProfile.userId,
          phoneNumber: userProfile.phone_number
        });
        setShowNewMissionDialog(false);

        // เพิ่มการรอสักครู่ก่อนรีเฟรชข้อมูล
        console.log('Waiting 5 seconds to refresh mission...');
        setTimeout(() => {
          console.log('Refreshing mission now...');
          refreshMission();
        }, 5000); // รอ 5 วินาที
      } catch (err) {
        console.error('Failed to create new mission:', err);
      }
    } else {
      console.error('Missing userId or phone number');
    }
  };

  if (isLoading) return null;
  if (isError) return null;

  if (!missionData || !missionData.items || missionData.items.length === 0) {
    return null;
  }

  const mission: TypesMission = missionData.items[0];

  const sortedTiers = [...mission.tiers].sort((a, b) => {
    if (a.status === 'processing') return -1;
    if (b.status === 'processing') return 1;

    return parseInt(b.name.split(' ')[1]) - parseInt(a.name.split(' ')[1]);
  });





  return (
    <div className='bg-white p-4 rounded-t-4xl h-full'>
      <DialogsNewMission
        config={config}
        open={showNewMissionDialog}
        onClose={() => setShowNewMissionDialog(false)}
        onCreateMission={handleCreateNewMission}
        isLoading={isMutating}
      />

      {config?.siteTemplate?.missionClient.button_text &&
        <div className='text-center mb-4'>
          <Link href={config.siteTemplate.missionClient.button_text_url} target='blank'>

            <Button
              variant="contained"
              className="m-auto border-none text-lg font-bold rounded-full shadow-none animate-bounce-slow hover:animate-none"
              style={{
                background: `linear-gradient(to bottom, ${config?.siteTemplate?.missionClient.button_text_gradient_start}, ${config?.siteTemplate?.missionClient.button_text_gradient_end})`,
                color: config?.siteTemplate?.mainClient.button_next_text_color
              }}
            >
              {config.siteTemplate.missionClient.button_text}
            </Button>
          </Link>
        </div>
      }


      {sortedTiers.map((tier: TypesTier, index: number) => {
        const tierConfig = config?.siteTemplate?.missionClient?.tiers[sortedTiers.length - index - 1];


        // วาง getTierDescription ตรงนี้
        const getTierDescription = (tierName: string) => {

          console.log('tierName', tierName)

          switch (tierName) {
            case 'TIER 1':
              return (
                <div className='leading-tight text-lg font-bold' style={{ color: tierConfig?.text_color }}>
                  <p>มียอดแทงหวย</p>
                  <p>{tier.target.toLocaleString()}฿ ขึ้นไปทุกวัน</p>
                  <p>ระยะเวลา {tier.max_level} วัน</p>
                  <p>รับเงินสะสมทันที {tier.reward.toLocaleString()}฿</p>
                </div>
              );
            case 'TIER 2':
              return (
                <div className='leading-tight text-lg font-bold' style={{ color: tierConfig?.text_color }}>
                  <p>มียอดแทงหวย</p>
                  <p>{tier.target.toLocaleString()}฿ ขึ้นไปต่อเนื่อง</p>
                  <p>ครบอีก {tier.max_level} วัน</p>
                  <p>รับเงินสะสมทันที {tier.reward.toLocaleString()}฿</p>
                </div>
              );
            case 'TIER 3':
              return (
                <div className='leading-tight text-lg font-bold' style={{ color: tierConfig?.text_color }}>

                  <p>มียอดแทงหวย {tier.target.toLocaleString()}฿</p>
                  <p>ขึ้นไปภายในวัน</p>
                  <p>รับเงินรางวัลทันที่ในวันนั้นๆ {tier.reward.toLocaleString()}฿</p>
                </div>
              );
            default:
              return (
                <div className='leading-tight text-lg font-bold' style={{ color: tierConfig?.text_color }}>
                  <p>มียอดแทงหวย</p>
                  <p>{tier.target.toLocaleString()}฿ ขึ้นไปทุกวัน</p>
                  {index !== 0 && <p>ครบ {tier.max_level} วัน</p>}
                  <p>รับเงินสะสมทันที {tier.reward.toLocaleString()}฿</p>
                </div>
              );
          }
        };

        const sortedLevels = [...tier.levels].sort((a, b) =>
          new Date(b.start_date).getTime() - new Date(a.start_date).getTime()
        );

        const latestLevel = sortedLevels[0];
        const remainingLevels = sortedLevels.slice(1);

        const progressBarCurrentBet = tier.status === 'processing' ? (currentBet ?? 0) : (latestLevel.current_bet ?? 0);

        const renderButton = () => {
          const isAwaitingReward = tier.status === 'awaiting_reward';
          const isPending = tier.status === 'pending';
          const isCompleted = tier.status === 'completed';
          const isProcessing = tier.status === 'processing';
          const isFailed = tier.status === 'failed';
          const isExpiredReward = tier.status === 'expire_reward';
          const isMissionFailed = mission.status === 'failed';

          if (isAwaitingReward) {
            return (
              <>
                <RewardExpirationTimer
                  expireDate={tier.expire_reward}
                  onExpire={handleRewardExpiration}
                />
                <Button
                  onClick={handleClaimReward}
                  className={`p-2 px-4 drop-shadow-lg rounded-full mb-4 text-lg font-bold w-[145px]`}
                  style={{
                    background: `linear-gradient(to bottom, ${tierConfig?.active_button_gradient_start}, ${tierConfig?.active_button_gradient_end})`,
                    color: tierConfig?.active_button_text_color
                  }}
                  disabled={isMutating || claimingReward}
                >
                  {isMutating || claimingReward ? 'Processing...' : translateStatus(tier.status)}
                </Button>
              </>
            );
          } else if (isExpiredReward && isMissionFailed) {
            return (
              <Button
                className={`p-2 px-4 drop-shadow-lg rounded-full mb-4 text-lg font-bold w-[145px]`}
                style={{
                  background: tierConfig?.bg_label,
                  color: tierConfig?.text_label_color,
                  opacity: 1
                }}
                disabled={true}
              >
                {translateStatus(tier.status)}
              </Button>
            );
          } else if (isPending || isFailed || isCompleted || isProcessing) {
            return (
              <Button
                className={`p-2 px-4 drop-shadow-lg rounded-full mb-4 text-lg font-bold w-[145px]`}
                style={{
                  background: `linear-gradient(to bottom, ${tierConfig?.button_gradient_start}, ${tierConfig?.button_gradient_end})`,
                  color: tierConfig?.button_text_color,
                  opacity: 1
                }}
                disabled={true}
              >
                {translateStatus(tier.status)}
              </Button>
            );
          }

          return null;
        };

        return (
          <div
            key={index}
            className='block shadow-md rounded-4xl overflow-hidden mb-4 border border-gray-100'
            style={{
              background: `linear-gradient(to bottom left, ${tierConfig?.bg_gradient_start || ''}, ${tierConfig?.bg_gradient_end || ''})`
            }}
          >
            <div className='p-4 relative'>
              <div className='grid grid-cols-[45%_1fr]'>
                <div className='flex'>
                  {tierConfig?.icon && <img src={tierConfig.icon} alt={`Tier ${index + 1} icon`} className="w-[100%] m-auto" />}
                  <Button
                    className="p-0 opacity-100 px-2 font-bold cursor-not-allowed rounded-r-full absolute left-0 top-[15px]"
                    disabled={true}
                    style={{ color: tierConfig?.text_label_color, background: tierConfig?.bg_label }}
                  >
                    {tier.name}
                  </Button>
                </div>
                <div className='block content-center text-right'>
                  {renderButton()}
                  <div className='leading-tight text-lg font-bold' style={{ color: tierConfig?.text_color }}>

                    {getTierDescription(tier.name)} {/* เรียกใช้ function ตรงนี้ */}
                    {/**
                    <p>มียอดแทงหวย</p>
                    <p>{tier.target.toLocaleString()}฿ ขึ้นไปทุกวัน</p>
                    {index !== 0 && <p>ครบ {tier.max_level} วัน</p>}

 * {index === 0 && <p>ไม่จำกัดจำนวนเดือน</p>}



                    <p>รับเงินสะสมทันที {tier.reward.toLocaleString()}฿</p>
                     */}
                  </div>
                </div>
              </div>
            </div>

            <div
              className='p-4 block bg-white'
              style={{
                background: `linear-gradient(to bottom, ${tierConfig?.box_gradient_start}, ${tierConfig?.box_gradient_end})`
              }}
            >
              <React.Fragment>
                <div className='grid grid-cols-[54px_1fr] gap-2 py-2'>
                  <div className='my-auto flex'>
                    <LogoSite />
                  </div>
                  <div className='block leading-tight'>
                    <p className='font-bold text-lg leading-tight'>{latestLevel.name} {translateStatus(latestLevel.status)} </p>
                    <p className='text-sm leading-tight'>{formatDateRange(latestLevel.start_date, latestLevel.expire_date)}</p>
                    <p className='text-sm leading-tight font-bold'>
                      <MissionTimer expireDate={latestLevel.expire_date} onExpire={refreshMission} />
                    </p>
                  </div>
                </div>
                <div className='block mt-2'>
                  <ProgressBar
                    current={progressBarCurrentBet}
                    total={tier.target}
                    barColor={tierConfig?.progress_bar_color || "#6AD9DA"}
                    textColor={tierConfig?.progress_text_color || "#000000"}
                    backgroundColor="#E0E0E0"
                    height={16}
                    borderRadius={8}
                  />
                </div>
              </React.Fragment>

              {expandedTiers[tier.name] && remainingLevels.map((level: TypesLevel, levelIndex: number) => (
                <React.Fragment key={levelIndex}>
                  <div className='block mt-2'>
                    <ProgressBar
                      current={level.current_bet || 0}
                      total={tier.target}
                      barColor={tierConfig?.progress_bar_color || "#6AD9DA"}
                      textColor={tierConfig?.progress_text_color || "#000000"}
                      backgroundColor="#E0E0E0"
                      height={16}
                      borderRadius={8}
                    />
                  </div>
                </React.Fragment>
              ))}

              {remainingLevels.length > 0 && (
                <IconButton
                  className='flex mx-auto text-4xl p-0'
                  size="large"
                  style={{ color: config?.siteTemplate?.historyClient.color_toggle }}
                  onClick={() => toggleTierExpansion(tier.name)}
                  aria-label={expandedTiers[tier.name] ? 'ซ่อนรายละเอียด' : 'ดูรายละเอียดเพิ่มเติม'}
                >
                  {expandedTiers[tier.name] ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
                </IconButton>
              )}
            </div>
          </div>
        );
      })}
      {mutationError && (
        <div className="text-red-500 mt-2">
          Error claiming reward: {mutationError instanceof Error ? mutationError.message : 'An error occurred'}
        </div>
      )}
    </div>
  );
};

export default BodyMission;
