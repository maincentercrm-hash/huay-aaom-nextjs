export type TierDetail = {
  name: string;
  period: number;
  target: number;
  reward: number;
  max_level: number;
  follow_up_days: number;
  expire_reward_days: number;
  max_consecutive_fails: number;
  notify_before_expire?: number;
  notify_interval?: number;
  processing_delay: number; // Add this new field
}

export interface BaseFlexMessageContent {
  title: string;
  description: string;
  imageUrl: string;
  subDescription?: string;
  buttonTitle?: string;
  buttonUrl?: string;
}

export interface FlexMessages {
  followup: BaseFlexMessageContent;
  missionSuccess: BaseFlexMessageContent;
  missionFailed: BaseFlexMessageContent;
  missionComplete: BaseFlexMessageContent;
  getReward: BaseFlexMessageContent;
  rewardNotification: BaseFlexMessageContent;
}

export interface SiteTemplateConfig {
  logo: string;
  project_name: string;
  slogan: string;
  phoneNumberConfirm: {
    background: string;
  };
  mainClient: {
    background: string;
    nav_color: string;
    nav_text_color: string;
    button_get_text: string;
    button_get_gradient_start: string;
    button_get_gradient_end: string;
    button_get_text_color: string;
    button_next_text: string;
    button_next_gradient_start: string;
    button_next_gradient_end: string;
    button_next_text_color: string;
  };
  slider: {
    images: Array<{
      url: string;
      link: string;
    }>;
  };
  missionClient: {
    background: string;
    nav_color: string;
    nav_text_color: string;

    button_text: string;
    button_text_color: string;
    button_text_gradient_start: string;
    button_text_gradient_end: string;
    button_text_url: string;

    username_text: string;
    username_text_color: string;

    tiers: Array<{
      icon: string;
      bg_gradient_start: string;
      bg_gradient_end: string;
      bg_label: string;
      text_label_color: string;
      button_gradient_start: string;
      button_gradient_end: string;
      button_text_color: string;
      active_button_gradient_start: string;
      active_button_gradient_end: string;
      active_button_text_color: string;
      text_color: string;
      progress_bar_color: string;
      progress_text_color: string;
      box_gradient_start: string;
      box_gradient_end: string;
      color_toggle: string;
    }>;
  };
  historyClient: {
    title: string;
    subtitle: string;
    color_title: string;
    color_subtitle: string;
    color_toggle: string;
    box_gradient_start: string;
    box_gradient_end: string;
  };
  restartMission: {
    icon: string;
    title: string;
    subtitle: string;
    buttonTitle: string;
  };
  condition: ConditionConfig;
  contact: {
    items: ContactConfig[];  // Changed from ContactConfig to ContactConfig[]
  };
}


export interface ConditionConfig {
  items: string[];
  box_gradient_start: string;
  box_gradient_end: string;
}

export interface ContactConfig {
  icon: string;
  title: string;
  url: string;
}

export type Config = {
  liff_id: string;
  channel_access_token: string;
  channel_secret: string;
  tiers: TierDetail[];
  telegram_bot_token: string;
  telegram_chat_id: string;
  firebase_config: {
    credential: string;
    bucketName: string;
  };
  flexMessages?: FlexMessages;
  siteTemplate?: SiteTemplateConfig;
  api_endpoint: string;
  line_at: string;
  api_key: string;
  line_sync_url: string;
};
