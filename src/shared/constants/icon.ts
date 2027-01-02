export const ICONS = {
  arrow: "/assets/icons/arrow.svg",
  star: "/assets/icons/star.svg",
  user: "/assets/icons/user.svg",
  mail: "/assets/icons/mail.svg",
  lock: "/assets/icons/lock.svg",
  eye: "/assets/icons/eye.svg",
} as const;

// IconSrc is a value type, so TypeScript checks that
// the icon passed is one of the values in ICONS instead of any random string.
export type IconSrc = (typeof ICONS)[keyof typeof ICONS];
