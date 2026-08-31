import React from 'react';
import { ThreatAnalyzer } from './ThreatAnalyzer/ThreatAnalyzer';

export { ThreatAnalyzer };

// Keep ThreatScanner export for backwards compatibility
export const ThreatScanner: React.FC = () => {
  return <ThreatAnalyzer />;
};

export default ThreatScanner;
