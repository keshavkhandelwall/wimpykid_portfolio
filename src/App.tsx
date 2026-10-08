import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import BookIntro from './components/book/BookIntro';
import PortfolioPage, { sections } from './pages/PortfolioPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BookIntro />} />
        {sections.map(({ path }) => <Route key={path} path={path} element={<PortfolioPage />} />)}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
