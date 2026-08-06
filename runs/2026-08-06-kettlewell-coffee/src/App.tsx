import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { HomePage } from "./pages/HomePage";
import { PlansPage } from "./pages/PlansPage";
import { StoryPage } from "./pages/StoryPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="plans" element={<PlansPage />} />
        <Route path="story" element={<StoryPage />} />
      </Route>
    </Routes>
  );
}
