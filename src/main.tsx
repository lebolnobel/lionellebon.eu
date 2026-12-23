import React from 'react';
import ReactDOM from 'react-dom/client';
import { IconContext } from 'react-icons';

import App from './app/App.tsx';

import './styles/styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <IconContext.Provider value={{ attr: { 'aria-hidden': 'true' } }}>
      <App />
    </IconContext.Provider>
  </React.StrictMode>,
);
