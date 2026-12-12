import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import AppShell from './AppShell';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter, Routes, Route } from "react-router";
import AuthPage from './pages/auth_page';
import RegisterPage from './pages/register_page';
import MainPage from './pages/main_page';
import MePage from './pages/me_page';
import GiftPage from './pages/gift_page';
import SantaPage from './pages/santa_page';
import GiftsPage from './pages/gifts_page';
import ManualGiftingPage from './pages/manual_gifting_page';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<AppShell />}>
        <Route index element={<MainPage/>} />
        <Route path="about" element={<div>О проекте</div>} />
        <Route path="auth" element={<AuthPage></AuthPage>} />
        <Route path="me" element={<MePage></MePage>} />
        <Route path="gift" element={<GiftPage></GiftPage>} />
        <Route path="santa" element={<SantaPage></SantaPage>} />
        <Route path="gifts" element={<GiftsPage></GiftsPage>} />
        <Route path="register" element={<RegisterPage></RegisterPage>} />
        <Route path="manualGifing" element={<ManualGiftingPage></ManualGiftingPage>} />
        <Route path="*" element={<div>Страница не найдена</div>} />
      </Route>
    </Routes>
  </BrowserRouter>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
