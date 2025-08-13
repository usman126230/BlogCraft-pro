
let currentFetcher = window.fetch.bind(window);

/**
 * Sets the fetch implementation used by the application. This is used by the mock server
 * to inject itself into the request pipeline.
 * @param newFetcher The new fetch function to use.
 */
export const setFetcher = (newFetcher: typeof window.fetch): void => {
    currentFetcher = newFetcher;
};

/**
 * The fetch implementation used throughout the application. It will be either the
 * browser's native fetch or the mock fetcher if the mock server is running.
 */
const appFetch = (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    return currentFetcher(input, init);
};

export default appFetch;
