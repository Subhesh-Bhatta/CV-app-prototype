import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import "./Index.css";
import Form from './pages/form';
import Profile from './pages/profile';

function App() {
  return (
    <Router>
      <Routes>
        {/* Route for the Profile component */}
        <Route path="/profile"
         element={<Profile />}
        />

        {/* Route for the Form component */}
        <Route path="/form"
        element={<Form />}
        />
       
        {/* Navigating the default path to profile route */}
        <Route path="/" element={<Navigate replace to="/profile" />} />
      </Routes>

    </Router>
  );
}


export default App;