import {initAnalytics,trackPage} from './lib/analytics';
import {initMenuModalReturn} from './lib/menuModalReturn';
import {initFeaturedAudioFade} from './lib/featuredAudioFade';
import {initModalScrollLock} from './lib/modalScrollLock';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);

initModalScrollLock();
initMenuModalReturn();
initFeaturedAudioFade();

initAnalytics();
trackPage('/main-index/','Main landing page — Forgotten Composers');
