export class ExternalApiError extends Error {
  constructor(
    message: string,
    public status?: number,
    public source?: string
  ) {
    super(message);
  }
}

export async function fetchWithTimeout(
  url: string,
  source: string,
  timeout = 4000
) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const res = await fetch(url, { signal: controller.signal });

    if (!res.ok) {
      throw new ExternalApiError(
        `HTTP ${res.status}`,
        res.status,
        source
      );
    }

    return await res.json();

  } catch (error: any) {

    if (error.name === 'AbortError') {
      throw new ExternalApiError('Timeout', 408, source);
    }

    if (error instanceof ExternalApiError) {
      throw error;
    }

    throw new ExternalApiError(error.message, undefined, source);

  } finally {
    clearTimeout(id);
  }
}
