import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useFavorites } from "../context/FavoriteContext";

interface RecipeDetailType {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strInstructions: string;
  [key: string]: any;
}

export default function RecipeDetail() {
  const { recipeId } = useParams<{ recipeId: string }>();
  const [recipe, setRecipe] = useState<RecipeDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
        );
        if (!response.ok) throw new Error("Failed to fetch recipe");
        const data = await response.json();
        setRecipe(data.meals[0]);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [recipeId]);

  if (loading) return <div className="text-center my-5">Loading...</div>;
  if (error) return <div className="alert alert-danger my-3">{error}</div>;
  if (!recipe) return null;

  const ingredients: string[] = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient) ingredients.push(`${ingredient} - ${measure}`);
  }

  const toggleFavorite = () => {
    if (isFavorite(recipe.idMeal)) {
      removeFavorite(recipe.idMeal);
    } else {
      addFavorite(recipe.idMeal);
    }
  };

  return (
    <main className="container my-4">
      <h2>{recipe.strMeal}</h2>
      <button
        className={`btn ${isFavorite(recipe.idMeal) ? "btn-danger" : "btn-primary"} mb-3`}
        onClick={toggleFavorite}
      >
        {isFavorite(recipe.idMeal) ? "Remove from Favorites" : "Add to Favorites"}
      </button>
      <div className="row">
        <div className="col-md-5">
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="img-fluid rounded mb-3"
          />
          <h5>Ingredients</h5>
          <ul>
            {ingredients.map((ing, idx) => (
              <li key={idx}>{ing}</li>
            ))}
          </ul>
        </div>
        <div className="col-md-7">
          <h5>Instructions</h5>
          <p>{recipe.strInstructions}</p>
        </div>
      </div>
    </main>
  );
}