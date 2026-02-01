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
    'Cho phép các đội mới đăng ký tham gia cuộc thi',
  [SETTING_KEYS.CONTEST_AUTO_APPROVE]:
    'Tự động duyệt các đơn đăng ký mà không cần kiểm duyệt',
  [SETTING_KEYS.CONTEST_MAINTENANCE_MODE]:
    'Bật chế độ bảo trì để hạn chế truy cập trang web',
  [SETTING_KEYS.NOTIFICATION_EMAIL_ENABLED]:
    'Gửi email thông báo cho các đội khi có cập nhật',
  [SETTING_KEYS.CONTEST_INFO]:
    'Thông tin cơ bản về cuộc thi (tên, năm, deadline, ngày thi)',
  [SETTING_KEYS.ADMIN_CONTACT]:
    'Thông tin liên hệ quản trị viên (email, phone)',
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
