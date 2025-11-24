import { useState, useEffect } from "react";
import RecipeCard from "../components/RecipeCard";
import { useFavorites } from "../context/FavoriteContext";

interface Recipe {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

export default function Favorites() {
  const { favorites } = useFavorites();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const dataPromises = favorites.map(async (id) => {
          const res = await fetch(
            `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
          );
          const data = await res.json();
          return data.meals[0];
        });
        const results = await Promise.all(dataPromises);
        setRecipes(results);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (favorites.length > 0) fetchFavorites();
    else setRecipes([]);
  }, [favorites]);

  return (
    <>
      <main className="container my-4">
        <h2 className="mb-4">My Favorites</h2>
        {loading && <div className="text-center my-5">Loading...</div>}
        {favorites.length === 0 && !loading && (
          <div className="alert alert-info">No favorites yet. Browse recipes to add some!</div>
        )}
        <div className="row">
          {recipes.map((recipe) => (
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