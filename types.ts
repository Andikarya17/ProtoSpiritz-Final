
export type ScoutStatus = 'POTENSIAL' | 'LAYAK TRIAL' | 'BUTUH PENGAMATAN';

export interface Player {
  id: string;
  name: string;
  position: string;
  positionAbbr: string;
  jerseyNumber: string;
  gender: string;
  height: string;
  weight: string;
  wingspan: string;
  age: number;
  country: string;
  university: string;
  avgSpeed: string;
  jumpReach: string;
  image: string;
  summaryStats: SummaryStats;
}

export interface Candidate {
  id: string;
  name: string;
  gender: string;
  position: string;
  positionAbbr: string;
  height: string;
  weight: string;
  wingspan: string;
  age: number | string;
  country: string;
  university: string;
  avgSpeed: string;
  jumpReach: string;
  image: string;
  isAssigned?: boolean;
  stats: SummaryStats;
}

export interface Scout {
  id: string;
  name: string;
  initials: string;
  region: string;
  workload: number;
}

export interface Assignment {
  id: string;
  candidateName: string;
  scoutName: string;
  timestamp: string;
}

export interface ScoutReport {
  id: string;
  candidateId: string;
  status: ScoutStatus;
  notes: string;
  createdAt: string;
}

export interface SummaryStats {
  gp: string;
  ppg: string;
  rpg: string;
  apg: string;
  spg: string;
  bpg: string;
  tpg: string;
  ft: string;
  fg: string;
  p3: string;
  fta: string;
  fga: string;
  p3a: string;
  ftPct: string;
  fgPct: string;
  p3Pct: string;
}

export interface Match {
  id: string;
  date: string;
  opponent: string;
  location: string;
  type: string;
  status: 'Home' | 'Away';
  venue: string;
  score: string;
  result: 'W' | 'L';
}

export interface MatchStats {
  points: number;
  rebounds: number;
  assist: number;
  steals: number;
  blocks: number;
  turnovers: number;
  ft: number;
  fta: number;
  fg: number;
  fga: number;
  p3: number;
  p3a: number;
}
