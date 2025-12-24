import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './styles/main.scss';
import Login from './pages/Login';
import { AuthProvider } from './contexts/AuthContext';
import { FolderProvider } from './contexts/FolderContext';


const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <FolderProvider>
          <Routes>
            <Route path="/" element={<Login />} />
          </Routes>
        </FolderProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);