import { Routes, Route } from "react-router-dom";
import AllNotesPage from './pages/AllNotesPage';
import ShowSingleNotePage from './pages/ShowSingleNotePage';
import CreateNotePage from './pages/CreateNotePage';
import EditNotePage from './pages/EditNotePage';

function App() {

  return (
    <Routes>
      <Route path="/notes" element={<AllNotesPage />} />
      <Route path="/notes/:id" element={<ShowSingleNotePage />} />
      <Route path="/notes/new" element={<CreateNotePage />} />
      <Route path="/notes/:id/edit" element={<EditNotePage />} />
    </Routes>
  )
}

export default App
