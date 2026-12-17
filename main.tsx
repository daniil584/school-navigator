import React from'react';import{createRoot}from'react-dom/client';import NavigatorPage from'./pages/NavigatorPage';import AdminPage from'./pages/AdminPage';import'./style.css';
const isAdmin=location.hash==='#/admin'||location.hash.startsWith('#/admin?');createRoot(document.getElementById('root')!).render(<React.StrictMode>{isAdmin?<AdminPage/>:<NavigatorPage/>}</React.StrictMode>);
