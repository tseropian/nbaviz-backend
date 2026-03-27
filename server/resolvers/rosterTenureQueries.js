import { loadRosterTenureDocument } from '../lib/rosterTenureLoader.js';

export default {
  rosterTenure: async () => loadRosterTenureDocument(),

  rosterTenureSeason: async (parent, { year }) => {
    const doc = await loadRosterTenureDocument();
    if (!doc) return null;
    const block = doc.byYear.find((b) => b.year === year);
    return block || null;
  },

  rosterTenureTeam: async (parent, { year, teamKey }) => {
    const doc = await loadRosterTenureDocument();
    if (!doc) return null;
    const block = doc.byYear.find((b) => b.year === year);
    if (!block) return null;
    return block.teams.find((t) => t.key === teamKey) || null;
  },
};
