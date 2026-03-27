import queries from './queries.js';
import mutations from './mutations.js';
import rosterTenureQueries from './rosterTenureQueries.js';

export default {
  Query: {
    ...queries,
    ...rosterTenureQueries,
  },
  Mutation: mutations,
};
