# Roster tenure visualization

## GraphQL

The backend exposes roster tenure data from **`roster-tenure.json`** (same file as the frontend `public/data/` asset).

### Environment

- **`ROSTER_TENURE_JSON_PATH`** (optional): absolute path to `roster-tenure.json`.  
  If unset, the server looks for  
  `nbaviz-frontend/public/data/roster-tenure.json` relative to the monorepo (sibling of `nbaviz-backend`).

### Queries

```graphql
query FullRosterTenure {
  rosterTenure {
    columnSeasons
    dataYears
    generatedAt
    byYear {
      year
      teams {
        key
        name
        color
        conference
        totalPlayers
        earliestJoin
        joinCells {
          seasonEndYear
          count
          players { name pos }
        }
        roster {
          name
          pos
          joinSeason
        }
      }
    }
  }
}

query OneSeason {
  rosterTenureSeason(year: 2025) {
    year
    teams {
      key
      name
      joinCells { seasonEndYear count }
    }
  }
}

query OneTeam {
  rosterTenureTeam(year: 2025, teamKey: "GSW") {
    name
    roster {
      name
      joinSeason
    }
  }
}
```

- **`rosterTenure`** — full document; `null` if the JSON file is missing.
- **`rosterTenureSeason(year)`** — one season’s team list (matrix rows for that year).
- **`rosterTenureTeam(year, teamKey)`** — single team with `roster` and `joinCells`.

The file is read from disk and **cached** until its modification time changes.

## Generating the JSON

From **nbaviz-parser** (see `ROSTER_DATA.md` there):

1. `npm run roster:scrape`
2. `npm run roster:process`

That writes `nbaviz-frontend/public/data/roster-tenure.json`, which the API serves when using the default path.

This backend repo does **not** store roster tenure in MySQL; exposure is file-based for now.
