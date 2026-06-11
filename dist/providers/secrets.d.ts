/**
 * Read the API key for a provider from ~/.mypensieve/.secrets/{provider}.json.
 * The file must contain a JSON object with an `api_key` string field.
 *
 * Checks directory (0700) and file (0600) permissions, warns if wrong.
 * Throws if the file is missing or the api_key field is absent/empty.
 */
export declare function readProviderApiKey(provider: string): string;
/**
 * Check whether an API key file exists for a provider (does not validate contents).
 */
export declare function hasProviderApiKey(provider: string): boolean;
//# sourceMappingURL=secrets.d.ts.map