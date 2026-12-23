import { useEffect, useState } from 'react';
import { Excalidraw } from '@excalidraw/excalidraw';
import '@excalidraw/excalidraw/index.css';

// Map the site's themes (dark / light / contrast) onto Excalidraw's two.
function readTheme() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

export default function Draw() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    const sync = () => setTheme(readTheme());
    document.addEventListener('themechange', sync);
    return () => document.removeEventListener('themechange', sync);
  }, []);

  return (
    <div className="draw-canvas" style={{ height: '100%', width: '100%' }}>
      <Excalidraw theme={theme} />
    </div>
  );
}
