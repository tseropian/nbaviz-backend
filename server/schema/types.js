export default `
  type Category {
    id: ID
    name: String
  },
  type Team {
    id: ID,
    city: String,
    colour: String,
    name: String,
    key: String,
    conference: String,
    startSeason: Int,
    endSeason: Int,
  },
  type Ranking {
    id: ID,
    season: Int,
    date: String,
    conference: String,
    team: String,
    position: Int,
    wins: Int,
    losses: Int,
    gamesBehind: Int,
    psg: Float,
    pag: Float
  },
  type Season {
    year: Int,
    startDate: String,
    endDate: String,
    weekNb: Int,

  },
  type HighLow {
    year: Int,
    highDelta: String,
    highTeams: [String],
    lowDelta: String,
    lowTeams: [String],

  },

  type RosterTenurePlayer {
    name: String!
    pos: String
  }

  type RosterTenureJoinCell {
    seasonEndYear: Int!
    count: Int!
    players: [RosterTenurePlayer!]!
  }

  type RosterTenureRosterRow {
    name: String!
    pos: String
    joinSeason: Int!
  }

  type RosterTenureTeam {
    key: String!
    name: String!
    color: String!
    conference: String!
    joinCells: [RosterTenureJoinCell!]!
    roster: [RosterTenureRosterRow!]!
    totalPlayers: Int!
    earliestJoin: Int!
  }

  type RosterTenureYearBlock {
    year: Int!
    teams: [RosterTenureTeam!]!
  }

  type RosterTenureDocument {
    columnSeasons: [Int!]!
    dataYears: [Int!]!
    generatedAt: String
    byYear: [RosterTenureYearBlock!]!
  }
`;
