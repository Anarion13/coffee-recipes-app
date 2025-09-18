import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HomePage, NewRecipePage, RecipeDetailPage, EditRecipePage } from './pages'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/recipe/new" element={<NewRecipePage />} />
        <Route path="/recipe/:id" element={<RecipeDetailPage />} />
        <Route path="/recipe/:id/edit" element={<EditRecipePage />} />
      </Routes>
    </Router>
  )
}

export default App