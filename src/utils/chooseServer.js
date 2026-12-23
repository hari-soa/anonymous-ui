const HEALTH_TIMEOUT = 5000;

const cleanUrl = (url) => (url || "").replace(/\/+$/, "");

const isHealthy = async (url) => {
  try {
    const response = await fetch(`${url}/health`, {
      signal: AbortSignal.timeout(HEALTH_TIMEOUT),
    });

    return response.ok;
  } catch {
    return false;
  }
};

export const chooseServer = async ({ API_URL, API_BACKUP_URL }) => {
  const main = cleanUrl(API_URL) || "http://localhost:4000";
  const backup = cleanUrl(API_BACKUP_URL);

  if (!backup) return main;

  return (await isHealthy(main)) ? main : backup;
};
