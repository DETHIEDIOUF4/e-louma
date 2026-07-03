import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LEGAL_PATH } from './constants/routes';
import HomePage from './pages/HomePage';
import LegalPage from './pages/LegalPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path={LEGAL_PATH} element={<LegalPage />} />
      </Routes>
    </BrowserRouter>
  );
}
