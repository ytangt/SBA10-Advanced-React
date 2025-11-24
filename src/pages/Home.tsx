import { useState, useEffect } from "react";
import RecipeCard from "../components/RecipeCard";

interface Category {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
}

export default function Home() {
  const [categories, setCategories] = useState<Category[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
        if (!res.ok) throw new Error("Failed to fetch categories");
        const data = await res.json();
        setCategories(data.categories);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <>
      <main className="container my-4">
        <h2 className="mb-4">Recipe Categories</h2>
        {loading && <div className="text-center my-5">Loading...</div>}
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="row">
          {categories?.map((cat) => (
            <RecipeCard
              key={cat.idCategory}
              categoryName={cat.strCategory} 
              title={cat.strCategory}
              image={cat.strCategoryThumb}
            />
          ))}
        </div>
      </main>
    </>
  );
}