import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { Geoportal } from './geoportal.tsx';
import { BrowserRouter } from 'react-router-dom';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Geoportal />
        </BrowserRouter>
    </StrictMode>,
);
