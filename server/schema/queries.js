// import types from './types';

export default `
  type Query {

    seasons(year: String): [Season!],
        
    teams(
      city: String, 
      name: String, 
      key: String,
      colour: String, 
      conference: String, 
      year: Int
    ): [Team!]
  
    rankings(season: String, teams: String): [Ranking!]

    seasonRankings(teams: String): [Ranking!]
    
    seasonHighLow(year: String): [HighLow!]

    """Full roster-tenure dataset from roster-tenure.json (see ROSTER_TENURE_JSON_PATH)."""
    rosterTenure: RosterTenureDocument

    """Single season block (matrix row set for one end-year, e.g. 2025 = 2024-25)."""
    rosterTenureSeason(year: Int!): RosterTenureYearBlock

    """One team for one season."""
    rosterTenureTeam(year: Int!, teamKey: String!): RosterTenureTeam
  }
`;
