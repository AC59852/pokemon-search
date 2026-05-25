import pokemon from 'pokemontcgsdk';

// This initializes the SDK once when the server starts
pokemon.configure({ apiKey: "9ef85f5c-1cdb-4e1d-b257-57256d403a52 " });

// Export the configured instance
export default pokemon;
