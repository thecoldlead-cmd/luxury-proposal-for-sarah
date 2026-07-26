export type ProposalStage = 'welcome' | 'main' | 'planning' | 'confirmation' | 'celebration';

export type ThemeMode = 'dark' | 'light';

export type FeelingOption = 
  | '🥰 In Love'
  | '❤️ Ready Forever'
  | '😍 Excited'
  | '😊 Happy'
  | '🤍 Peaceful'
  | '💍 Can\'t Wait';

export interface WeddingPlanningData {
  weddingDate: string;
  weddingTime: string;
  weddingLocation: string;
  personalMessage: string;
  selectedFeeling: FeelingOption | null;
}

export interface ProposalSavedState {
  proposalId: string;
  brideName: string;
  groomName: string;
  agreed: boolean;
  acceptedAt?: string;
  planningData: WeddingPlanningData;
}
