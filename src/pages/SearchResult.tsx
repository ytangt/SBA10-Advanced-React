import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";

interface Recipe {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function SearchResults() {
  const query = useQuery().get("query") || "";
  const [recipes, setRecipes] = useState<Recipe[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query) return;
    const fetchResults = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
        );
        if (!res.ok) throw new Error("Failed to fetch search results");
        const data = await res.json();
        setRecipes(data.meals); 
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [query]);

  return (
    <>
      <main className="container my-4">
        <h2 className="mb-4">Search Results for "{query}"</h2>

        {loading && <div className="text-center my-5">Loading...</div>}
        {error && <div className="alert alert-danger">{error}</div>}
        {!loading && !recipes && (
          <div className="alert alert-info">No recipes found for "{query}"</div>
        )}

        <div className="row">
          {recipes?.map((recipe) => (
            <RecipeCard
              key={recipe.idMeal}
              id={recipe.idMeal}
              title={recipe.strMeal}
              image={recipe.strMealThumb}
            />
          ))}
        </div>
      </main>
    </>
  );
}