import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from 'react-redux';
import Header from "./components/header";
import HomePage from "./pages/Home";
import StorePage from "./pages/Store";

import store from './storemanage';
export default function App() {
  return (
    <Provider store={store}>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/store" element={<StorePage />} />
        </Routes>
      </Router>
    </Provider>
  );
}
