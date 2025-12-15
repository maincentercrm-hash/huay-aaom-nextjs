'use client'

import { useState } from 'react'

import Dialog from '@mui/material/Dialog'

import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import IconButton from '@mui/material/IconButton'
import CloseIcon from '@mui/icons-material/Close'
import Pagination from '@mui/material/Pagination'


import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';

import { useMissionHistory } from '@/actions/useMissionHistory'
import { useProcessingMission } from '@/actions/useProcessingMission'
import LogoSite from '@/components/global/logoSite'
import formatDateRange from '@/components/global/functions/formatDateRange'
import translateStatus from '@/components/global/functions/translateStatus'
import ProgressBar from '@/components/client/progressBar'
import type { Config } from '@/types/administrator/configTypes'
import type { TypesLevel, TypesMission, TypesTier } from '@/types/missionTypes'



type propsDialogsHistory = {
  userId: string | undefined;
  config: Config | undefined;
}

const DialogsHistory = ({ userId, config }: propsDialogsHistory) => {
  const [open, setOpen] = useState<boolean>(false)
  const [expandedMissions, setExpandedMissions] = useState<{ [key: string]: boolean }>({})
  const { missions, isLoading, error, pagination, handlePageChange } = useMissionHistory(userId || '')
  const { data: processingMissionData, currentBet } = useProcessingMission(userId)

  const handleClickOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  const handlePaginationChange = (event: React.ChangeEvent<unknown>, value: number) => {
    handlePageChange(value);
  };

  const toggleMissionExpansion = (missionId: string) => {
    setExpandedMissions(prev => ({ ...prev, [missionId]: !prev[missionId] }));
  };

  const getTierConfig = (tierNumber: number) => {
    if (!config?.siteTemplate?.missionClient?.tiers) return null;
    const tiersLength = config.siteTemplate.missionClient.tiers.length;
    const tierIndex = tiersLength - tierNumber;


    return tierIndex >= 0 && tierIndex < tiersLength ? config.siteTemplate.missionClient.tiers[tierIndex] : null;
  };

  const renderMission = (mission: TypesMission) => {
    if (!mission || !processingMissionData || !processingMissionData.items || processingMissionData.items.length === 0) {
      return null; // หรือคุณอาจจะ return ส่วน UI ที่แสดงว่ากำลังโหลดข้อมูล
    }

    const isProcessing = mission._id === processingMissionData.items[0]?._id;

    const sortedTiers = [...mission.tiers].sort((a: TypesTier, b: TypesTier) =>
      parseInt(b.name.split(' ')[1]) - parseInt(a.name.split(' ')[1])
    );

    const highestTier = sortedTiers[0];
    const tierNumber = parseInt(highestTier.name.split(' ')[1]);
    const tierConfig = getTierConfig(tierNumber);

    const latestLevel = [...highestTier.levels].sort((a: TypesLevel, b: TypesLevel) =>
      new Date(b.start_date).getTime() - new Date(a.start_date).getTime()
    )[0];

    const progressBarCurrentBet = isProcessing && highestTier.status === 'processing' ? (currentBet ?? 0) : (latestLevel.current_bet ?? 0);

    const isActiveTier = highestTier.status === 'processing' || highestTier.status === 'awaiting_reward';

    const progressBarColor = isActiveTier
      ? (tierConfig?.progress_bar_color || "#6AD9DA")
      : "#CCCCCC"; // สีเทาสำหรับ tier ที่ไม่ active

    return (
      <div key={mission._id}
        className="px-4 pt-4 border rounded-lg shadow-sm mb-4"
        style={{
          background: `linear-gradient(to bottom, ${config?.siteTemplate?.historyClient.box_gradient_start}, ${config?.siteTemplate?.historyClient.box_gradient_end})`
        }}
      >
        <div className="mt-2 leading-none">
          <div className='grid grid-cols-[48px_1fr] gap-2 items-center'>
            <LogoSite />
            <div className='block leading-none'>
              <p className='font-bold text-lg leading-none'>{translateStatus(highestTier.status)}</p>
              <p className='text-xs leading-none'>{formatDateRange(latestLevel.start_date, latestLevel.expire_date)}</p>
            </div>
          </div>
          <div className='block mt-2'>
            <ProgressBar
              current={progressBarCurrentBet}
              total={highestTier.target}
              barColor={progressBarColor}
              textColor={tierConfig?.progress_text_color || "#000000"}
              backgroundColor="#E0E0E0"
              height={16}
              borderRadius={8}
            />
          </div>
        </div>



        <IconButton
          className='flex mx-auto text-4xl p-0'
          size="large"
          style={{ color: config?.siteTemplate?.historyClient.color_toggle }}
          onClick={() => toggleMissionExpansion(mission._id)}
          aria-label={expandedMissions[mission._id] ? 'ซ่อนรายละเอียด' : 'ดูรายละเอียดเพิ่มเติม'}>
          {expandedMissions[mission._id] ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
        </IconButton>

        {expandedMissions[mission._id] && (
          <div className="">
            {sortedTiers.map((tier: TypesTier, index: number) => {
              // const currentTierNumber = parseInt(tier.name.split(' ')[1]);
              //  const currentTierConfig = getTierConfig(currentTierNumber);

              return (
                <div key={index} className="mb-4">
                  <div className='flex gap-2'>
                    <p className="text-sm font-bold uppercase">{tier.name}</p>
                    <p className='text-xs'>สถานะ: {translateStatus(tier.status)}</p>
                    <p className='text-xs'>เป้า: {tier.target.toLocaleString()}฿</p>
                    <p className='text-xs'>รางวัล: {tier.reward.toLocaleString()}฿</p>
                  </div>

                  {tier.levels.sort((a: TypesLevel, b: TypesLevel) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime()).map((level: TypesLevel, levelIndex: number) => {
                    const levelCurrentBet = isProcessing && tier.status === 'processing' && levelIndex === 0 ? (currentBet ?? 0) : (level.current_bet ?? 0);

                    return (
                      <div key={levelIndex} className="mt-2">
                        <div className='flex gap-2'>
                          <p className="text-sm font-bold uppercase">{level.name}</p>
                          <p className='text-xs'>{translateStatus(level.status)}</p>
                        </div>
                        <p className='text-xs'>{formatDateRange(level.start_date, level.expire_date)}</p>
                        <div className='block mt-2'>


                          <ProgressBar
                            current={levelCurrentBet}
                            total={tier.target}
                            barColor={progressBarColor}
                            textColor={tierConfig?.progress_text_color || "#000000"}
                            backgroundColor="#E0E0E0"
                            height={16}
                            borderRadius={8}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <p onClick={handleClickOpen} className='cursor-pointer text-lg'>
        ประวัติ
      </p>

      <Dialog
        onClose={handleClose}
        aria-labelledby='customized-dialog-title'
        open={open}
        fullWidth
        PaperProps={{ sx: { overflow: 'visible', minHeight: '80vh', minWidth: '95%', marginTop: 'auto !important' } }}
      >
        <DialogTitle id='customized-dialog-title'>

          <IconButton
            aria-label="close"
            size="small"
            className='bg-error rounded-sm p-0 absolute right-4 top-4'
            onClick={handleClose}
          >
            <CloseIcon className='font-bold text-3xl text-white' />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {isLoading && <p>Loading mission history...</p>}
          {error && <p>Error loading mission history: {error.message}</p>}


          <div className='text-center'>
            <p className='font-bold text-2xl' style={{ color: config?.siteTemplate?.historyClient.color_title }}>
              {config?.siteTemplate?.historyClient.title}
            </p>
            <p className='max-w-[50%] mx-auto leading-none' style={{ color: config?.siteTemplate?.historyClient.color_subtitle }}>
              {config?.siteTemplate?.historyClient.subtitle}
            </p>
          </div>

          {pagination && (
            <div className="mt-4 flex justify-center">
              <Pagination
                count={pagination.totalPages}
                page={pagination.currentPage}
                onChange={handlePaginationChange}
                variant="outlined"
                shape="rounded"
                className='mb-4'
                size='small'
              />
            </div>
          )}


          {missions && missions.map((mission: TypesMission) => renderMission(mission))}
        </DialogContent>
      </Dialog>
    </>
  )
}

export default DialogsHistory
