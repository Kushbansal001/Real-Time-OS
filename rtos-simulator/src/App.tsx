import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Theory from './pages/Theory';
import RtosAlgorithms from './pages/Algorithms';
import RtosSimulator from './pages/RtosSimulator';
import GeneralScheduler from './pages/GeneralScheduler';
import Comparison from './pages/Comparison';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/theory" element={<Theory />} />
        <Route path="/rtos-algorithms" element={<RtosAlgorithms />} />
        <Route path="/rtos-simulator" element={<RtosSimulator />} />
        <Route path="/general-scheduler" element={<GeneralScheduler />} />
        <Route path="/comparison" element={<Comparison />} />
      </Routes>
    </Router>
  );
}

export default App;