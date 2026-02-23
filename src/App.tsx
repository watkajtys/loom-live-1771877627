import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LegacyApp from './LegacyApp';
import LofiLoom from './components/lofi/LofiLoom';
import WealthForecaster from './components/wealth/WealthForecaster';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WealthForecaster />} />
        <Route path="/lofi" element={<LofiLoom />} />
        <Route path="/legacy" element={<LegacyApp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
