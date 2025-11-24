### Reflection

#### Most challenging part of the project
The most challenging part of this project was managing state and routing for multiple pages while keeping the data consistent. Specifically, ensuring that clicking on a recipe category would correctly navigate to the category page and then clicking a recipe would display the correct recipe detail required careful handling of IDs, URL parameters, and the data fetched from the API.

#### Design decision
A significant part of the project involved modifying and refactoring the code I had already written to make everything work correctly together. For example, I spent quite a bit of time adjusting the RecipeCard component and the routing logic so that it could handle both category navigation and recipe detail pages properly. I also ensured that state management with hooks and the FavoritesContext worked consistently across all pages. This approach allowed me to reuse components efficiently and maintain a consistent UI, even though it required extra time to carefully adapt and debug the existing code.