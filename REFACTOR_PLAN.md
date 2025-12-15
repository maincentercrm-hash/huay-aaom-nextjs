# Refactor Plan: Retirement Lottery NextJS Frontend

## สรุปภาพรวม

โปรเจ็คนี้ใช้ **Material-UI (MUI)** เป็น UI Framework หลัก และจะใช้ต่อไป
ปัญหาหลักที่ต้อง refactor:
1. ชื่อ field ไม่ตรงกับหน่วยที่ใช้ (`days` แต่จริงๆ คือ `hours`)
2. โค้ดยาวและยุ่งเหยิง โดยเฉพาะหน้า Tier Setting (352 บรรทัด)
3. ไม่มี Form Validation

---

## Phase 1: แก้ไขชื่อ Field ให้ตรงกับ Backend

### ไฟล์ที่ต้องแก้ไข:

| ไฟล์ | การเปลี่ยนแปลง |
|------|--------------|
| `src/types/administrator/configTypes.ts` | เปลี่ยน `follow_up_days` → `follow_up_hours`, `expire_reward_days` → `expire_reward_hours` |
| `src/components/dashboard/setting/tierSetting.tsx` | อัพเดท field names และ default values |

### รายละเอียด:

```typescript
// Before (configTypes.ts)
export type TierDetail = {
  follow_up_days: number;
  expire_reward_days: number;
  // ...
}

// After
export type TierDetail = {
  follow_up_hours: number;      // เปลี่ยนชื่อให้ตรงกับ Backend
  expire_reward_hours: number;  // เปลี่ยนชื่อให้ตรงกับ Backend
  // ...
}
```

---

## Phase 2: Refactor หน้า Tier Setting + Validation

### โครงสร้างปัจจุบัน (ปัญหา):

```
tierSetting.tsx (352 บรรทัด)
├── State management (tiers, snackbar)
├── Handlers (handleTierChange, handleSaveConfig)
├── useEffect (fetch config)
├── ไม่มี validation
└── JSX ทั้งหมดอยู่ใน return เดียว
    ├── Tier 1 Accordion (ซ้ำกัน)
    ├── Tier 2 Accordion (ซ้ำกัน)
    └── Tier 3 Accordion (ซ้ำกัน)
```

### โครงสร้างใหม่ (แยก Components):

```
src/components/dashboard/setting/tier/
├── index.tsx                    # Main TierSetting component
├── TierAccordion.tsx            # Reusable accordion for each tier
├── TierFormFields.tsx           # Form fields component พร้อม validation
├── TierSummary.tsx              # Summary display component
├── hooks/
│   └── useTierSettings.ts       # Custom hook for tier state management
├── validation.ts                # Validation schema และ rules
├── types.ts                     # Tier-specific types
└── constants.ts                 # Default values, labels
```

### Validation Schema:

```typescript
// src/components/dashboard/setting/tier/validation.ts

export interface TierValidationErrors {
  period?: string
  target?: string
  reward?: string
  max_level?: string
  follow_up_hours?: string
  expire_reward_hours?: string
  max_consecutive_fails?: string
  processing_delay?: string
}

export const validateTier = (tier: TierDetail, tierIndex: number): TierValidationErrors => {
  const errors: TierValidationErrors = {}

  // Period validation
  if (tier.period <= 0) {
    errors.period = 'ระยะเวลาต้องมากกว่า 0'
  }
  if (tier.period > 720) { // max 30 days
    errors.period = 'ระยะเวลาต้องไม่เกิน 720 ชั่วโมง (30 วัน)'
  }

  // Target validation
  if (tier.target <= 0) {
    errors.target = 'เป้าหมายต้องมากกว่า 0'
  }

  // Reward validation
  if (tier.reward < 0) {
    errors.reward = 'รางวัลต้องเป็นค่าบวก'
  }

  // Max level validation (Tier 1, 2 only)
  if (tierIndex < 2 && tier.max_level <= 0) {
    errors.max_level = 'จำนวน Level ต้องมากกว่า 0'
  }

  // Follow up hours validation
  if (tier.follow_up_hours <= 0) {
    errors.follow_up_hours = 'ชั่วโมงติดตามต้องมากกว่า 0'
  }
  if (tier.follow_up_hours >= tier.period) {
    errors.follow_up_hours = 'ชั่วโมงติดตามต้องน้อยกว่าระยะเวลามิชชัน'
  }

  // Expire reward hours validation
  if (tier.expire_reward_hours <= 0) {
    errors.expire_reward_hours = 'ชั่วโมงหมดอายุต้องมากกว่า 0'
  }

  // Max consecutive fails validation (Tier 3 only)
  if (tierIndex === 2 && tier.max_consecutive_fails <= 0) {
    errors.max_consecutive_fails = 'จำนวนครั้งล้มเหลวต้องมากกว่า 0'
  }

  // Processing delay validation
  if (tier.processing_delay < 0) {
    errors.processing_delay = 'เวลาหน่วงต้องเป็นค่าบวก'
  }

  return errors
}

export const validateAllTiers = (tiers: TierDetail[]): boolean => {
  for (let i = 0; i < tiers.length; i++) {
    const errors = validateTier(tiers[i], i)
    if (Object.keys(errors).length > 0) {
      return false
    }
  }
  return true
}
```

### TierAccordion Component (MUI):

```tsx
// src/components/dashboard/setting/tier/TierAccordion.tsx
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Chip,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

interface TierAccordionProps {
  tier: TierDetail
  index: number
  expanded: boolean
  onChange: (index: number, field: keyof TierDetail, value: string | number) => void
  onExpand: (index: number) => void
  errors: TierValidationErrors
  isUnlimited?: boolean
}

export const TierAccordion = ({
  tier,
  index,
  expanded,
  onChange,
  onExpand,
  errors,
  isUnlimited
}: TierAccordionProps) => {
  const hasErrors = Object.keys(errors).length > 0

  return (
    <Accordion
      expanded={expanded}
      onChange={() => onExpand(index)}
      sx={{
        border: hasErrors ? '1px solid #f44336' : 'none',
        '&:before': { display: 'none' }
      }}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          {tier.name}
        </Typography>
        <Chip
          label={`${tier.reward} บาท`}
          color="primary"
          size="small"
          sx={{ mr: 2 }}
        />
        {hasErrors && (
          <Chip
            label="มีข้อผิดพลาด"
            color="error"
            size="small"
          />
        )}
      </AccordionSummary>
      <AccordionDetails>
        <TierFormFields
          tier={tier}
          index={index}
          onChange={onChange}
          errors={errors}
          isUnlimited={isUnlimited}
        />
        <TierSummary tier={tier} />
      </AccordionDetails>
    </Accordion>
  )
}
```

### TierFormFields Component (MUI + Validation):

```tsx
// src/components/dashboard/setting/tier/TierFormFields.tsx
import { Grid, TextField } from '@mui/material'
import { TierDetail } from '@/types/administrator/configTypes'
import { TierValidationErrors } from './validation'
import { FIELD_LABELS } from './constants'

interface TierFormFieldsProps {
  tier: TierDetail
  index: number
  onChange: (index: number, field: keyof TierDetail, value: string | number) => void
  errors: TierValidationErrors
  isUnlimited?: boolean
}

export const TierFormFields = ({
  tier,
  index,
  onChange,
  errors,
  isUnlimited
}: TierFormFieldsProps) => {
  const handleChange = (field: keyof TierDetail) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.type === 'number'
      ? Number(e.target.value)
      : e.target.value
    onChange(index, field, value)
  }

  return (
    <Grid container spacing={2}>
      {/* Period */}
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          type="number"
          label={FIELD_LABELS.period}
          value={tier.period}
          onChange={handleChange('period')}
          error={!!errors.period}
          helperText={errors.period || 'ระยะเวลาที่ลูกค้าต้องทำยอดให้สำเร็จ'}
          inputProps={{ min: 1, max: 720 }}
        />
      </Grid>

      {/* Target */}
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          type="number"
          label={FIELD_LABELS.target}
          value={tier.target}
          onChange={handleChange('target')}
          error={!!errors.target}
          helperText={errors.target || 'ยอดเดิมพันขั้นต่ำที่ต้องทำ'}
          inputProps={{ min: 1 }}
        />
      </Grid>

      {/* Reward */}
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          type="number"
          label={FIELD_LABELS.reward}
          value={tier.reward}
          onChange={handleChange('reward')}
          error={!!errors.reward}
          helperText={errors.reward || 'รางวัลที่ได้รับเมื่อสำเร็จ'}
          inputProps={{ min: 0 }}
        />
      </Grid>

      {/* Max Level (Tier 1, 2 only) */}
      {!isUnlimited && (
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            type="number"
            label={FIELD_LABELS.max_level}
            value={tier.max_level}
            onChange={handleChange('max_level')}
            error={!!errors.max_level}
            helperText={errors.max_level || 'จำนวน Level ที่ต้องผ่าน'}
            inputProps={{ min: 1 }}
          />
        </Grid>
      )}

      {/* Follow Up Hours */}
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          type="number"
          label={FIELD_LABELS.follow_up_hours}
          value={tier.follow_up_hours}
          onChange={handleChange('follow_up_hours')}
          error={!!errors.follow_up_hours}
          helperText={errors.follow_up_hours || 'ส่งข้อความติดตามหลังจากเริ่มมิชชัน'}
          inputProps={{ min: 1 }}
        />
      </Grid>

      {/* Expire Reward Hours */}
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          type="number"
          label={FIELD_LABELS.expire_reward_hours}
          value={tier.expire_reward_hours}
          onChange={handleChange('expire_reward_hours')}
          error={!!errors.expire_reward_hours}
          helperText={errors.expire_reward_hours || 'ถ้าไม่กดรับรางวัลจะหมดอายุหลังจากสำเร็จมิชชัน'}
          inputProps={{ min: 1 }}
        />
      </Grid>

      {/* Max Consecutive Fails (Tier 3 only) */}
      {isUnlimited && (
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            type="number"
            label={FIELD_LABELS.max_consecutive_fails}
            value={tier.max_consecutive_fails}
            onChange={handleChange('max_consecutive_fails')}
            error={!!errors.max_consecutive_fails}
            helperText={errors.max_consecutive_fails || 'จำนวนครั้งที่ล้มเหลวติดต่อกันได้สูงสุด'}
            inputProps={{ min: 1 }}
          />
        </Grid>
      )}

      {/* Processing Delay */}
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          type="number"
          label={FIELD_LABELS.processing_delay}
          value={tier.processing_delay}
          onChange={handleChange('processing_delay')}
          error={!!errors.processing_delay}
          helperText={errors.processing_delay || 'หน่วงเวลาก่อนประมวลผล'}
          inputProps={{ min: 0 }}
        />
      </Grid>
    </Grid>
  )
}
```

### Custom Hook พร้อม Validation:

```tsx
// src/components/dashboard/setting/tier/hooks/useTierSettings.ts
import { useState, useEffect, useCallback } from 'react'
import { useConfig } from '@/actions/useConfig'
import { TierDetail } from '@/types/administrator/configTypes'
import { DEFAULT_TIERS } from '../constants'
import { validateTier, validateAllTiers, TierValidationErrors } from '../validation'

export const useTierSettings = () => {
  const [tiers, setTiers] = useState<TierDetail[]>(DEFAULT_TIERS)
  const [errors, setErrors] = useState<TierValidationErrors[]>([{}, {}, {}])
  const [isSaving, setIsSaving] = useState(false)
  const [expandedTier, setExpandedTier] = useState<number | null>(0)
  const { getConfig, updateTierSettings, isLoading, error } = useConfig()

  useEffect(() => {
    const fetchConfig = async () => {
      const config = await getConfig()
      if (config?.tiers) {
        setTiers(config.tiers)
      }
    }
    fetchConfig()
  }, [])

  const handleTierChange = useCallback((
    index: number,
    field: keyof TierDetail,
    value: string | number
  ) => {
    setTiers(prev => {
      const newTiers = [...prev]
      newTiers[index] = { ...newTiers[index], [field]: value }

      // Validate on change
      const newErrors = [...errors]
      newErrors[index] = validateTier(newTiers[index], index)
      setErrors(newErrors)

      return newTiers
    })
  }, [errors])

  const validateAll = useCallback((): boolean => {
    const newErrors = tiers.map((tier, index) => validateTier(tier, index))
    setErrors(newErrors)

    // Find first tier with errors and expand it
    const firstErrorIndex = newErrors.findIndex(e => Object.keys(e).length > 0)
    if (firstErrorIndex !== -1) {
      setExpandedTier(firstErrorIndex)
    }

    return validateAllTiers(tiers)
  }, [tiers])

  const saveTiers = async (): Promise<{ success: boolean; message: string }> => {
    // Validate before saving
    if (!validateAll()) {
      return {
        success: false,
        message: 'กรุณาแก้ไขข้อผิดพลาดก่อนบันทึก'
      }
    }

    setIsSaving(true)
    try {
      const result = await updateTierSettings(tiers)
      if (result) {
        return { success: true, message: 'บันทึกการตั้งค่าสำเร็จ' }
      }
      return { success: false, message: 'เกิดข้อผิดพลาดในการบันทึก' }
    } finally {
      setIsSaving(false)
    }
  }

  return {
    tiers,
    errors,
    isLoading,
    isSaving,
    error,
    expandedTier,
    setExpandedTier,
    handleTierChange,
    saveTiers,
    validateAll,
  }
}
```

### Constants:

```tsx
// src/components/dashboard/setting/tier/constants.ts
import { TierDetail } from '@/types/administrator/configTypes'

export const DEFAULT_TIERS: TierDetail[] = [
  {
    name: 'Tier 1',
    period: 30,
    target: 100,
    reward: 29,
    max_level: 3,
    follow_up_hours: 15,
    expire_reward_hours: 14,
    max_consecutive_fails: 3,
    notify_before_expire: 86400,
    processing_delay: 60,
  },
  {
    name: 'Tier 2',
    period: 35,
    target: 300,
    reward: 59,
    max_level: 3,
    follow_up_hours: 18,
    expire_reward_hours: 14,
    max_consecutive_fails: 3,
    notify_before_expire: 86400,
    processing_delay: 60,
  },
  {
    name: 'Tier 3',
    period: 168,
    target: 1000,
    reward: 199,
    max_level: -1, // unlimited
    follow_up_hours: 100,
    expire_reward_hours: 90,
    max_consecutive_fails: 3,
    notify_before_expire: 86400,
    notify_interval: 604800,
    processing_delay: 60,
  },
]

export const FIELD_LABELS = {
  period: 'ระยะเวลามิชชัน (ชั่วโมง)',
  target: 'เป้าหมายยอดเดิมพัน',
  reward: 'รางวัล (บาท)',
  max_level: 'จำนวน Level',
  follow_up_hours: 'ติดตาม (ชั่วโมง)',
  expire_reward_hours: 'หมดอายุรางวัล (ชั่วโมง)',
  max_consecutive_fails: 'ล้มเหลวติดต่อกัน (ครั้ง)',
  processing_delay: 'หน่วงเวลาประมวลผล (นาที)',
  notify_before_expire: 'แจ้งเตือนก่อนหมดอายุ (วินาที)',
  notify_interval: 'ช่วงเวลาแจ้งเตือน (วินาที)',
}
```

---

## Phase 3: Refactor หน้าอื่นๆ

### 3.1 General Setting (`mainSetting.tsx`)

**ปัญหา:** 372 บรรทัด, Accordion ซ้ำกัน

**แนวทาง:**
```
src/components/dashboard/setting/general/
├── index.tsx
├── sections/
│   ├── LiffSection.tsx
│   ├── MessageApiSection.tsx
│   ├── TelegramSection.tsx
│   ├── FirebaseSection.tsx
│   └── ExternalApiSection.tsx
└── hooks/
    └── useGeneralSettings.ts
```

### 3.2 Flex Message Setting (`flexMessageSetting.tsx`)

**ปัญหา:** 277 บรรทัด, แต่ละ message type ซ้ำกัน

**แนวทาง:**
```
src/components/dashboard/setting/flex-message/
├── index.tsx
├── FlexMessageCard.tsx          # Reusable card for each message type
├── FlexMessagePreview.tsx       # Preview component
└── hooks/
    └── useFlexMessageSettings.ts
```

### 3.3 Site Template Setting (`siteTempleteSetting.tsx`)

**ปัญหา:** 590 บรรทัด (ใหญ่ที่สุด), มีหลาย sections

**แนวทาง:** (มี sections แยกอยู่แล้ว แต่ยังอยู่ในไฟล์เดียว)
```
src/components/dashboard/setting/site-template/
├── index.tsx
├── hooks/
│   └── useSiteTemplateSettings.ts
└── (ใช้ sections ที่มีอยู่แล้ว)
```

---

## Phase 4: ปรับปรุง UI/UX (MUI)

### 4.1 Loading States (MUI Skeleton)

```tsx
import { Skeleton, Stack } from '@mui/material'

{isLoading ? (
  <Stack spacing={2}>
    <Skeleton variant="rounded" height={60} />
    <Skeleton variant="rounded" height={60} />
    <Skeleton variant="rounded" height={60} />
  </Stack>
) : (
  // content
)}
```

### 4.2 Save Button with Loading

```tsx
import { LoadingButton } from '@mui/lab'

<LoadingButton
  variant="contained"
  color="primary"
  loading={isSaving}
  onClick={handleSave}
  disabled={hasErrors}
>
  บันทึกการตั้งค่า
</LoadingButton>
```

### 4.3 Error Alert

```tsx
import { Alert, Collapse } from '@mui/material'

<Collapse in={hasErrors}>
  <Alert severity="error" sx={{ mb: 2 }}>
    กรุณาแก้ไขข้อผิดพลาดก่อนบันทึก
  </Alert>
</Collapse>
```

---

## สรุปลำดับการทำงาน

### Priority 1: Critical (ทำก่อน)
- [ ] แก้ไขชื่อ field ใน `configTypes.ts` (`days` → `hours`)
- [ ] แก้ไขชื่อ field ใน `tierSetting.tsx`
- [ ] ทดสอบว่า API ทำงานได้ถูกต้องกับ Backend

### Priority 2: High (Tier Setting Refactor + Validation)
- [ ] สร้างโครงสร้าง folder `tier/`
- [ ] สร้าง `validation.ts` พร้อม validation rules
- [ ] สร้าง `constants.ts` และ `types.ts`
- [ ] สร้าง custom hook `useTierSettings.ts` พร้อม validation
- [ ] สร้าง `TierFormFields.tsx` พร้อม error states
- [ ] สร้าง `TierAccordion.tsx`
- [ ] สร้าง `TierSummary.tsx`
- [ ] สร้าง `index.tsx` (main component)

### Priority 3: Medium
- [ ] Refactor `mainSetting.tsx`
- [ ] Refactor `flexMessageSetting.tsx`
- [ ] เพิ่ม Loading states

### Priority 4: Low
- [ ] Refactor `siteTempleteSetting.tsx`
- [ ] ปรับปรุง UI/UX ทั่วไป

---

## Validation Rules Summary

| Field | Tier 1 & 2 | Tier 3 | Rule |
|-------|-----------|--------|------|
| `period` | ✓ | ✓ | > 0, ≤ 720 ชั่วโมง |
| `target` | ✓ | ✓ | > 0 |
| `reward` | ✓ | ✓ | ≥ 0 |
| `max_level` | ✓ | - | > 0 (Tier 1, 2 เท่านั้น) |
| `follow_up_hours` | ✓ | ✓ | > 0, < period |
| `expire_reward_hours` | ✓ | ✓ | > 0 |
| `max_consecutive_fails` | - | ✓ | > 0 (Tier 3 เท่านั้น) |
| `processing_delay` | ✓ | ✓ | ≥ 0 |

---

## ประมาณการไฟล์ที่จะเปลี่ยนแปลง

| Phase | ไฟล์ใหม่ | ไฟล์แก้ไข | ไฟล์ลบ |
|-------|---------|----------|-------|
| Phase 1 | 0 | 2 | 0 |
| Phase 2 | 7 | 1 | 1 (tierSetting.tsx ย้ายไป tier/) |
| Phase 3 | 4 | 3 | 0 |
| Phase 4 | 0 | ~5 | 0 |
| **รวม** | **11** | **~11** | **1** |

---

## ข้อควรระวัง

1. **Breaking Changes:** การเปลี่ยนชื่อ field ต้องทำพร้อมกับ Backend
2. **Validation UX:** ควร validate แบบ real-time ขณะพิมพ์ ไม่ใช่แค่ตอนกด save
3. **Testing:** ควรทดสอบทุก feature หลัง refactor
4. **Error Messages:** ข้อความ error ต้องชัดเจนและเป็นภาษาไทย

---

*สร้างเมื่อ: 2025-12-15*
*อัพเดท: 2025-12-15 - ปรับใช้ MUI และเพิ่ม Validation*
*ผู้สร้าง: Claude Code*
