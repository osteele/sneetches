export const ACCESS_TOKEN_KEY = 'access_token';
export const SHOW_KEY = 'show';

interface Settings {
  accessToken: string;
  show: ShowSettings;
}

export interface ShowSettings {
  forks: boolean;
  stars: boolean;
  update: boolean;
}

export const DefaultShowSettings: ShowSettings = {
  forks: false,
  stars: true,
  update: false,
};

export async function getSettings(): Promise<Settings> {
  const object = await chrome.storage.sync.get([ACCESS_TOKEN_KEY, SHOW_KEY]);
  return {
    accessToken: object[ACCESS_TOKEN_KEY],
    show: { ...DefaultShowSettings, ...object[SHOW_KEY] },
  };
}

export const getAccessToken: () => Promise<string> = () =>
  getSettings().then((object) => object.accessToken);
