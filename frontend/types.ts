export enum MatchStatus {
  MATCH = 'MATCH',
  DEVIATION = 'DEVIATION',
  NO_BID = 'NO_BID'
}

export enum OverallRating {
  GO = 'GO',
  CHECK = 'CHECK',
  NO_GO = 'NO_GO'
}

export interface TechnicalSpecs {
  lumen?: string;
  watt?: string;
  kelvin?: string;
  cri?: string;
  ip?: string;
  cutout?: string;
  control?: string;
}

export interface LVPosition {
  posNumber: string;
  description: string;
  quantity: number;
  referenceBrand?: string;
  specs: TechnicalSpecs;
  brumbergProposal: {
    articleNumber: string;
    seriesName: string;
    specs: string;
  };
  status: MatchStatus;
  comment: string;
}

export interface Stakeholder {
  role: string;
  company: string;
  location: string;
}

export interface ProjectMetaData {
  projectName: string;
  location: string;
  date: string;
  submissionDate: string;
  stakeholders: Stakeholder[];
}

export interface StrategyAnalysis {
  matchCount: number;
  deviationCount: number;
  noBidCount: number;
  overallRating: OverallRating;
  recommendation: string;
  risks: string[];
}

export interface AnalysisResult {
  projectData: ProjectMetaData;
  strategy: StrategyAnalysis;
  positions: LVPosition[];
}

export interface FileUploadState {
  file: File | null;
  base64: string | null;
  isUploading: boolean;
}