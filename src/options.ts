import { ACCESS_TOKEN_KEY, DefaultShowSettings, SHOW_KEY } from './settings';

export function inputElement(id: string): HTMLInputElement {
  return document.querySelector('#' + id) as HTMLInputElement;
}

async function saveOptions() {
  await chrome.storage.sync.set({
    access_token: inputElement('access-token').value,
    show: {
      forks: inputElement('show-forks').checked,
      stars: inputElement('show-stars').checked,
      update: inputElement('show-update').checked,
    },
  });
}

async function restoreOptions() {
  const items = await chrome.storage.sync.get([ACCESS_TOKEN_KEY, SHOW_KEY]);
  const accessToken = items[ACCESS_TOKEN_KEY];
  const show = { ...DefaultShowSettings, ...(items[SHOW_KEY] || {}) };
  inputElement('access-token').value = accessToken || '';
  inputElement('show-forks').checked = show.forks;
  inputElement('show-stars').checked = show.stars;
  inputElement('show-update').checked = show.update;
}

document.addEventListener('DOMContentLoaded', restoreOptions);

export function addInputEventListeners() {
  Array.prototype.forEach.call(
    document.getElementsByTagName('input'),
    (elt: HTMLElement) => addEventListener('change', saveOptions),
  );
}

addInputEventListeners();
