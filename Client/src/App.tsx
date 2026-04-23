import { Route, Routes } from "react-router-dom";
import Form4 from "./pages/form4";
import ThankYou from "./pages/ThankYou";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Form4 />} />
      <Route path="/thank-you" element={<ThankYou />} />
    </Routes>
  );
}

export default App;