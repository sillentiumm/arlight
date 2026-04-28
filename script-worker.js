const sharedWorker = new SharedWorker('shared-worker.js');
const port = sharedWorker.port;

const themeButton = document.getElementById('theme-button');
const tabCountElement = document.getElementById('tab-count');
const root = document.documentElement;
let tabCount = 0;
let currentTheme = 'light';

port.onmessage = (e) => {
  const { type, count, theme } = e.data;
  if (type === 'TAB_COUNT_UPDATED') {
    tabCount = count;
    updateTabCountUI();
    updateThemeUI(theme);
  }

  if (type === 'THEME_UPDATED') {
    currentTheme = theme;
    updateThemeUI(theme);
  }
};

port.postMessage({ type: 'ADD_TAB' });

const updateTabCountUI = () => tabCountElement.textContent = `Открытых вкладок: ${tabCount}`;

const updateThemeUI = (theme) => {
  if (theme === 'light') {
    root.removeAttribute('theme');
    themeButton.textContent = 'Темная тема'
  } else {
    root.setAttribute('theme', 'dark');
    themeButton.textContent = 'Светлая тема'
  }
}

themeButton.addEventListener('click', () => {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  port.postMessage({ type: 'UPDATE_THEME', data: currentTheme });
});

window.addEventListener('beforeunload', () => {
  port.postMessage({ type: 'REMOVE_TAB' });
});

updateTabCountUI();
updateThemeUI();
