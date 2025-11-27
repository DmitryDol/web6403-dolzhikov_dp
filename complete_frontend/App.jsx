import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import AboutPage from "./pages/About";
import MainPage from "./pages/MainPage";
import LoginPage from "./pages/Login";
import MyRoadmapsPage from "./pages/MyRoadmaps";
import RoadmapPage from "./pages/Roadmap";
import RegisterPage from "./pages/Register";
import EditProfilePage from "./pages/EditProfile";
import RoadmapSearchPage from "./pages/RoadmapSearch";
import CreateRoadmapPage from "./pages/CreateRoadmap";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/index" element={<MainPage />} />
        <Route path="/aboutpage" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/my_roadmaps" element={<MyRoadmapsPage />} />
        <Route path="/create_roadmap" element={<CreateRoadmapPage />} />
        <Route path="/roadmaps/:id" element={<RoadmapPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/editprofile" element={<EditProfilePage />} />
        <Route path="/roadmapsearch" element={<RoadmapSearchPage />} />
        <Route path="/" element={<MainPage />} /> {/* Default route */}
      </Routes>
    </Router>
  );
};

export default App;
