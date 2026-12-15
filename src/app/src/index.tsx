import ReactDOM, { type Container } from 'react-dom/client';
import './index.css';
import { BrowserRouter, Routes, Route } from "react-router";
import AuthPage from './pages/auth_page';
import RegisterPage from './pages/register_page';
import MainPage from './pages/main_page';
import MePage from './pages/me_page';
import GiftPage from './pages/gift_page';
import SantaPage from './pages/santa_page';
import GiftsPage from './pages/gifts_page';
import ManualGiftingPage from './pages/manual_gifting_page';
import QRGiftingPage from './pages/qr_gifting_page';
import QRStationPage from './pages/qr_station_page';
import AppShell from './AppShell';

const root = ReactDOM.createRoot(document.getElementById('root') as Container);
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
        <Route path='autoGifing' element={<QRGiftingPage></QRGiftingPage>} />
        <Route path='station' element={<QRStationPage></QRStationPage>}/>
        <Route path="*" element={<div>Страница не найдена</div>} />
      </Route>
    </Routes>
  </BrowserRouter>
);
