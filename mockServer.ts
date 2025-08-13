import { handleApiRequest } from './server/api';
import { setFetcher } from './services/fetcher';

const MOCK_API_PREFIX = '/api/';

export function startMockServer() {
  const originalFetch = window.fetch;

  const mockFetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const url = typeof input === 'string' ? input : (input instanceof URL ? input.href : input.url);
    
    if (url.startsWith(MOCK_API_PREFIX)) {
      console.log(`[Mock Server] Intercepted API call: ${init?.method || 'GET'} ${url}`);
      
      const method = init?.method || 'GET';
      const body = init?.body ? JSON.parse(init.body as string) : null;
      
      await new Promise(res => setTimeout(res, 500));
      
      try {
        const { status, body: responseBody } = await handleApiRequest(method, url, body);
        
        if (status === 204) {
          // Return a response with no body for 204 No Content status
          return new Response(null, { status });
        }

        return new Response(JSON.stringify(responseBody), {
          status,
          headers: { 'Content-Type': 'application/json' },
        });
      } catch (error: any) {
         return new Response(JSON.stringify({ message: error.message }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        });
      }
    }

    // For all other requests, use the original fetch
    return originalFetch(input, init);
  };
  
  setFetcher(mockFetch);
  console.log('[Mock Server] Initialized and patched the application fetcher.');
}