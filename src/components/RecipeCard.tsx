import { Link } from "react-router-dom";

interface RecipeCardProps {
  id?: string; 
  categoryName?: string;
  title: string;
  image: string;
}

export default function RecipeCard({ id, categoryName, title, image }: RecipeCardProps) {
  const linkTo = id
    ? `/recipe/${id}`      
    : categoryName
    ? `/category/${categoryName}`
    : "#";

  return (
    <div className="col-md-3 col-sm-6 mb-4">
      <Link to={linkTo} className="text-decoration-none">
        <div className="card h-100 shadow-sm">
          <img src={image} className="card-img-top" alt={title} />
          <div className="card-body">
            <h5 className="card-title text-center">{title}</h5>
          </div>
        </div>
      </Link>
    </div>
  );
}