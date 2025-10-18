export type CustomBackNavigationAction = {
  type: string;
  source?: string;
  target?: string;
  payload?: {
    isTriggeredProgrammatically?: boolean;
    name?: string;
    params?: object;
    count?: number;
    merge?: boolean;
  };
};
