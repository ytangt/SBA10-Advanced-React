import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar';
import HomePage from './pages/Home'
import CategoryPage from './pages/CategoryPage'
import RecipeDetail from './pages/RecipeDetails'
import Favorites from './pages/Favorites'
import SearchResults from './pages/SearchResult';

function App() {
  return (
    <> 
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />} />  
        <Route path='/category/:categoryName' element={<CategoryPage />} />  
        <Route path="/recipe/:recipeId" element={<RecipeDetail />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/search" element={<SearchResults />} />
      </Routes>     
    </>
  )
}

export default App