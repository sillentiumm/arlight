let tabCount = 0;
let currentTheme = 'light';
const ports = new Set();

self.onconnect = (event) => {
  const port = event.ports[0];
  ports.add(port);

  port.onmessage = (e) => {
    const { type, data } = e.data;

    if (type === 'ADD_TAB') {
      tabCount++;
      broadcastTabCount();
    }

    if (type === 'REMOVE_TAB') {
      tabCount--;
      broadcastTabCount();
    }

    if (type === 'UPDATE_THEME') {
      currentTheme = data;
      broadcastTheme();
    }
  };

  port.postMessage({
    type: 'TAB_COUNT_UPDATED',
    count: tabCount,
    theme: currentTheme,
  });

  port.postMessage({
    type: 'THEME_UPDATED',
    theme: currentTheme,
  });

  port.start();
};

const broadcastTabCount = () => {
  ports.forEach((p) => {
    p.postMessage({ type: 'TAB_COUNT_UPDATED', count: tabCount, theme: currentTheme });
  });
}

const broadcastTheme = () => {
  ports.forEach((p) => {
    p.postMessage({ type: 'THEME_UPDATED', theme: currentTheme });
  });
}
