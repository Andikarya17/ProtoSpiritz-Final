
import { Player, Match, Candidate, ScoutReport, Scout, Assignment } from './types';

export const PLAYERS: Player[] = [
  {
    id: '1',
    name: 'Lebron James',
    position: 'Forward',
    positionAbbr: 'F',
    jerseyNumber: '23',
    gender: 'Pria',
    height: '206cm',
    weight: '113kg',
    wingspan: '214cm',
    age: 40,
    country: 'USA',
    university: 'St. Vincent-St. Mary',
    avgSpeed: '28km/j',
    jumpReach: '375cm',
    image: 'https://cdn.nba.com/headshots/nba/latest/1040x760/2544.png',
    summaryStats: {
      gp: '82', ppg: '25.7', rpg: '7.3', apg: '8.3', spg: '1.3', bpg: '0.5', tpg: '3.5',
      ft: '315', fg: '710', p3: '149', fta: '410', fga: '1310', p3a: '360',
      ftPct: '76.8%', fgPct: '54.2%', p3Pct: '41.4%'
    }
  },
  {
    id: '2',
    name: 'Anthony Davis',
    position: 'Center - Forward',
    positionAbbr: 'F/C',
    jerseyNumber: '3',
    gender: 'Pria',
    height: '208cm',
    weight: '115kg',
    wingspan: '227cm',
    age: 31,
    country: 'USA',
    university: 'Kentucky',
    avgSpeed: '24km/j',
    jumpReach: '380cm',
    image: 'https://cdn.nba.com/headshots/nba/latest/1040x760/203076.png',
    summaryStats: {
      gp: '76', ppg: '24.7', rpg: '12.6', apg: '3.5', spg: '1.2', bpg: '2.3', tpg: '2.1',
      ft: '420', fg: '680', p3: '25', fta: '515', fga: '1220', p3a: '90',
      ftPct: '81.6%', fgPct: '55.7%', p3Pct: '27.8%'
    }
  },
  {
    id: '3',
    name: 'Jarred Vanderbilt',
    position: 'Forward',
    positionAbbr: 'F',
    jerseyNumber: '2',
    gender: 'Pria',
    height: '203cm',
    weight: '97kg',
    wingspan: '216cm',
    age: 25,
    country: 'USA',
    university: 'Kentucky',
    avgSpeed: '27km/j',
    jumpReach: '360cm',
    image: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1629020.png',
    summaryStats: {
      gp: '64', ppg: '5.2', rpg: '4.8', apg: '1.2', spg: '1.2', bpg: '0.2', tpg: '0.8',
      ft: '45', fg: '120', p3: '10', fta: '68', fga: '230', p3a: '35',
      ftPct: '66.2%', fgPct: '51.8%', p3Pct: '28.6%'
    }
  },
  {
    id: '4',
    name: 'Gabe Vincent',
    position: 'Guard',
    positionAbbr: 'G',
    jerseyNumber: '7',
    gender: 'Pria',
    height: '188cm',
    weight: '91kg',
    wingspan: '198cm',
    age: 28,
    country: 'Nigeria',
    university: 'UC Santa Barbara',
    avgSpeed: '30km/j',
    jumpReach: '345cm',
    image: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1629731.png',
    summaryStats: {
      gp: '68', ppg: '9.4', rpg: '1.5', apg: '2.5', spg: '0.8', bpg: '0.1', tpg: '1.1',
      ft: '85', fg: '180', p3: '95', fta: '102', fga: '450', p3a: '280',
      ftPct: '83.3%', fgPct: '40.0%', p3Pct: '33.9%'
    }
  },
  {
    id: '5',
    name: 'Jaxson Hayes',
    position: 'Center',
    positionAbbr: 'C',
    jerseyNumber: '11',
    gender: 'Pria',
    height: '213cm',
    weight: '111kg',
    wingspan: '224cm',
    age: 24,
    country: 'USA',
    university: 'Texas',
    avgSpeed: '25km/j',
    jumpReach: '385cm',
    image: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1629637.png',
    summaryStats: {
      gp: '70', ppg: '4.3', rpg: '3.0', apg: '0.5', spg: '0.5', bpg: '0.4', tpg: '0.6',
      ft: '52', fg: '115', p3: '0', fta: '82', fga: '160', p3a: '2',
      ftPct: '63.4%', fgPct: '72.0%', p3Pct: '0%'
    }
  },
  {
    id: '6',
    name: 'Bronny James',
    position: 'Guard',
    positionAbbr: 'G',
    jerseyNumber: '9',
    gender: 'Pria',
    height: '188cm',
    weight: '95kg',
    wingspan: '201cm',
    age: 20,
    country: 'USA',
    university: 'USC',
    avgSpeed: '31km/j',
    jumpReach: '365cm',
    image: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1642277.png',
    summaryStats: {
      gp: '25', ppg: '0.7', rpg: '0.3', apg: '0.3', spg: '0.1', bpg: '0.1', tpg: '0.4',
      ft: '2', fg: '3', p3: '0', fta: '2', fga: '18', p3a: '11',
      ftPct: '100%', fgPct: '16.7%', p3Pct: '0%'
    }
  }
];

export const CANDIDATES: Candidate[] = [
  {
    id: 'c1',
    name: 'John Doe',
    gender: 'Laki-laki',
    position: 'Point Guard',
    positionAbbr: 'PG',
    height: '185 cm',
    weight: '78 kg',
    wingspan: '190 cm',
    age: 19,
    country: 'Indonesia',
    university: 'Universitas Indonesia',
    avgSpeed: '7.1 m/s',
    jumpReach: '65 cm',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    isAssigned: true,
    stats: {
      gp: '12', ppg: '23.5', rpg: '7.1', apg: '6.2', spg: '1.3', bpg: '0.8', tpg: '2.4',
      ft: '4.2', fg: '8.7', p3: '3.1', fta: '5.2', fga: '17.8', p3a: '7.4',
      ftPct: '81%', fgPct: '49%', p3Pct: '42%'
    }
  },
  {
    id: 'c2',
    name: 'Michael Smith',
    gender: 'Laki-laki',
    position: 'Shooting Guard',
    positionAbbr: 'SG',
    height: '193 cm',
    weight: '85 kg',
    wingspan: '198 cm',
    age: 20,
    country: 'USA',
    university: 'Duke',
    avgSpeed: '7.5 m/s',
    jumpReach: '72 cm',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    isAssigned: true,
    stats: {
      gp: '10', ppg: '19.2', rpg: '4.5', apg: '3.8', spg: '2.1', bpg: '0.3', tpg: '1.8',
      ft: '3.5', fg: '7.2', p3: '2.4', fta: '4.1', fga: '15.4', p3a: '6.2',
      ftPct: '85%', fgPct: '47%', p3Pct: '39%'
    }
  },
  {
    id: 'c3',
    name: 'David Wilson',
    gender: 'Laki-laki',
    position: 'Small Forward',
    positionAbbr: 'SF',
    height: '201 cm',
    weight: '95 kg',
    wingspan: '210 cm',
    age: 21,
    country: 'Canada',
    university: 'Kansas',
    avgSpeed: '6.8 m/s',
    jumpReach: '68 cm',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    isAssigned: true,
    stats: {
      gp: '15', ppg: '15.8', rpg: '8.4', apg: '2.5', spg: '1.1', bpg: '1.5', tpg: '2.1',
      ft: '2.8', fg: '6.4', p3: '1.2', fta: '3.9', fga: '13.2', p3a: '3.8',
      ftPct: '72%', fgPct: '48%', p3Pct: '32%'
    }
  }
];

export const SCOUTS: Scout[] = [
  { id: 's1', name: 'Andi Pratama', initials: 'AP', region: 'Jawa', workload: 2 },
  { id: 's2', name: 'Budi Santoso', initials: 'BS', region: 'Sumatra', workload: 0 },
];

export const ASSIGNMENTS: Assignment[] = [
  { id: 'a1', candidateName: 'John Doe', scoutName: 'Andi Pratama', timestamp: '24/02/2025, 10:30:00' },
  { id: 'a2', candidateName: 'Michael Smith', scoutName: 'Andi Pratama', timestamp: '22/02/2025, 14:15:00' },
];

export const SCOUT_REPORTS: ScoutReport[] = [
  {
    id: 'r1',
    candidateId: 'c1',
    status: 'POTENSIAL',
    notes: 'Visi bermain sangat luar biasa untuk anak seusianya. Akurasi tembakan tiga angka stabil di atas 40% dan memiliki leadership yang bagus.',
    createdAt: '24 Feb 2025'
  },
  {
    id: 'r2',
    candidateId: 'c2',
    status: 'LAYAK TRIAL',
    notes: 'Defensive instinct yang sangat tajam, sering mencuri bola dan memulai fastbreak. Perlu meningkatkan konsistensi tembakan jarak menengah.',
    createdAt: '22 Feb 2025'
  },
  {
    id: 'r3',
    candidateId: 'c3',
    status: 'BUTUH PENGAMATAN',
    notes: 'Size dan wingspan yang menjanjikan sebagai rim protector. Namun footwork dan fundamental offensive masih perlu banyak polesan.',
    createdAt: '20 Feb 2025'
  }
];

export const MATCHES: Match[] = [
  {
    id: 'm1',
    date: '28 November 2025',
    opponent: 'Dallas Mavericks',
    location: 'Crypto.com Arena',
    type: 'Pertandingan Resmi',
    status: 'Home',
    venue: 'Crypto.com Arena',
    score: '129 - 119',
    result: 'W'
  },
  {
    id: 'm2',
    date: '25 November 2025',
    opponent: 'Golden State Warriors',
    location: 'Chase Center',
    type: 'Friendly Match',
    status: 'Away',
    venue: 'Chase Center',
    score: '105 - 110',
    result: 'L'
  },
  {
    id: 'm3',
    date: '19 November 2025',
    opponent: 'Utah Jazz',
    location: 'Crypto.com Arena',
    type: 'Pertandingan Resmi',
    status: 'Home',
    venue: 'Crypto.com Arena',
    score: '115 - 98',
    result: 'W'
  }
];
