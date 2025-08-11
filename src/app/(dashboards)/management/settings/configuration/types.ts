export interface UserConfig {
  patternType: string;
  sequenceSettings: string;
  resetSequenceYearly: boolean;
  emailPattern: string;
  customPattern: string;
}

export type UserType = "student" | "teacher" | "parent";

export interface ConfigProps {
  data: UserConfig;
  setData: React.Dispatch<React.SetStateAction<UserConfig>>;
  tenant: string | null;
  handlePatternChange: (userType: UserType, value: string) => void;
  handleSequenceChange: (userType: UserType, value: string) => void;
  handleResetChange: (userType: UserType, checked: boolean) => void;
  handleEmailChange: (userType: UserType, value: string) => void;
}
