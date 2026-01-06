import { ApolloClient, InMemoryCache, HttpLink, from } from '@apollo/client';
import { onError } from '@apollo/client/link/error';
import toast from 'react-hot-toast';

// Error handling link
const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, locations, path }) => {
      console.error(
        `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`
      );
      toast.error(`GraphQL Error: ${message}`);
    });
  }

  if (networkError) {
    console.error(`[Network error]: ${networkError}`);
    toast.error('Network error - please check your connection');
  }
});

// HTTP link with retry logic
const httpLink = new HttpLink({
  uri: import.meta.env.VITE_LINERA_RPC || 'http://localhost:8080/graphql',
  credentials: 'same-origin',
});

// Apollo Client instance
export const apolloClient = new ApolloClient({
  link: from([errorLink, httpLink]),
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          towers: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
          enemies: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
          leaderboard: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
        },
      },
    },
  }),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
      errorPolicy: 'all',
    },
    query: {
      fetchPolicy: 'network-only',
      errorPolicy: 'all',
    },
    mutate: {
      errorPolicy: 'all',
    },
  },
});

// Helper function to check connection
export async function checkConnection(): Promise<boolean> {
  try {
    const result = await apolloClient.query({
      query: { kind: 'Document', definitions: [] } as any,
      fetchPolicy: 'network-only',
    });
    return true;
  } catch (error) {
    console.error('Connection check failed:', error);
    return false;
  }
}
