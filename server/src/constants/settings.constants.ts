export const SETTING_KEYS = {
  CONTEST_REGISTRATION_OPEN: 'contest.registration_open',
  CONTEST_AUTO_APPROVE: 'contest.auto_approve',
  CONTEST_MAINTENANCE_MODE: 'contest.maintenance_mode',

  NOTIFICATION_EMAIL_ENABLED: 'notification.email_enabled',

  CONTEST_INFO: 'contest.info',

  ADMIN_CONTACT: 'admin.contact',
} as const;

export const SETTING_DESCRIPTIONS = {
  [SETTING_KEYS.CONTEST_REGISTRATION_OPEN]:
    'Allow new teams to register for the competition',
  [SETTING_KEYS.CONTEST_AUTO_APPROVE]:
    'Automatically approve registrations without manual review',
  [SETTING_KEYS.CONTEST_MAINTENANCE_MODE]:
    'Enable maintenance mode to restrict website access',
  [SETTING_KEYS.NOTIFICATION_EMAIL_ENABLED]:
    'Send email notifications to teams when there are updates',
  [SETTING_KEYS.CONTEST_INFO]:
    'Basic information about the competition (name, year, deadline, competition date)',
  [SETTING_KEYS.ADMIN_CONTACT]:
    'Administrator contact information (email, phone)',
};

export const SETTING_DEFAULTS = {
  [SETTING_KEYS.CONTEST_REGISTRATION_OPEN]: true,
  [SETTING_KEYS.CONTEST_AUTO_APPROVE]: false,
  [SETTING_KEYS.CONTEST_MAINTENANCE_MODE]: false,
  [SETTING_KEYS.NOTIFICATION_EMAIL_ENABLED]: true,
  [SETTING_KEYS.CONTEST_INFO]: {
    name: '',
    year: '',
    registration_deadline: '',
    competition_date: '',
  },
  [SETTING_KEYS.ADMIN_CONTACT]: {
    email: '',
    phone: '',
  },
};

export type SettingKey = (typeof SETTING_KEYS)[keyof typeof SETTING_KEYS];

export const getAllowedKeys = (): string[] => {
  return Object.values(SETTING_KEYS);
};

export const isValidSettingKey = (key: string): boolean => {
  return getAllowedKeys().includes(key);
};
