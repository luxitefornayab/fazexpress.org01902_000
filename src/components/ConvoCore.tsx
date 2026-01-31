import { useEffect } from 'react';

declare global {
  interface Window {
    VG_CONFIG?: {
      ID: string;
      region: string;
      render: string;
    };
  }
}

export function ConvoCore() {
  useEffect(() => {
    console.log('[ConvoCore] Initialising...');

    const container = document.getElementById('VG_OVERLAY_CONTAINER');
    if (!container) {
      const newContainer = document.createElement('div');
      newContainer.id = 'VG_OVERLAY_CONTAINER';
      newContainer.style.width = '0';
      newContainer.style.height = '0';
      document.body.appendChild(newContainer);
      console.log('[ConvoCore] Container created');
    }

    if (window.VG_CONFIG) {
      console.log('[ConvoCore] Widget already initialized');
      return;
    }

    window.VG_CONFIG = {
      ID: '7QdqFiCgdFJ9GbqCPZUq',
      region: 'na',
      render: 'bottom-right',
    };
    console.log('[ConvoCore] Config set for agent: 7QdqFiCgdFJ9GbqCPZUq');

    const existingStylesheet = document.querySelector(
      'link[href="https://vg-bunny-cdn.b-cdn.net/vg_live_build/styles.css"]'
    );
    if (!existingStylesheet) {
      const stylesheet = document.createElement('link');
      stylesheet.rel = 'stylesheet';
      stylesheet.href = 'https://vg-bunny-cdn.b-cdn.net/vg_live_build/styles.css';
      document.head.appendChild(stylesheet);
      console.log('[ConvoCore] Stylesheet loaded');
    }

    const existingScript = document.querySelector(
      'script[src="https://vg-bunny-cdn.b-cdn.net/vg_live_build/vg_bundle.js"]'
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://vg-bunny-cdn.b-cdn.net/vg_live_build/vg_bundle.js';
      script.async = true;

      script.onload = () => {
        console.log('[ConvoCore] Script loaded successfully');
      };

      script.onerror = () => {
        console.error('[ConvoCore] Failed to load script');
      };

      document.body.appendChild(script);
      console.log('[ConvoCore] Script appended');
    }
  }, []);

  return null;
}
