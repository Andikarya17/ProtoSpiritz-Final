
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import PlayerList from './pages/PlayerList';
import PlayerStatsSummary from './pages/PlayerStatsSummary';
import PlayerMatchList from './pages/PlayerMatchList';
import MatchDetail from './pages/MatchDetail';
import PlayerDevelopment from './pages/PlayerDevelopment';
import PlayerComparison from './pages/PlayerComparison';
import ScoutReport from './pages/ScoutReport';
import PlayerCandidateComparison from './pages/PlayerCandidateComparison';
import AssignCandidate from './pages/AssignCandidate';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/players" replace />} />
          <Route path="players" element={<PlayerList />} />
          <Route path="players/:id/summary" element={<PlayerStatsSummary />} />
          <Route path="players/:id/matches" element={<PlayerMatchList />} />
          <Route path="players/:id/development" element={<PlayerDevelopment />} />
          <Route path="players/:playerId/matches/:matchId" element={<MatchDetail />} />
          <Route path="compare" element={<PlayerComparison />} />
          <Route path="scout-report" element={<ScoutReport />} />
          <Route path="potential" element={<PlayerCandidateComparison />} />
          <Route path="assign" element={<AssignCandidate />} />
          <Route path="*" element={<Navigate to="/players" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
