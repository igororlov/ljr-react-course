import Restaurant from "./components/Restaurant/Restaurant";
import { restaurants } from "./constants/mock";

console.log(restaurants);

const App = () => {
  return (
    <div>
      <h1>Restaurants in your area ({restaurants.length})</h1>
      <div>
        {restaurants && restaurants.length > 0 ? (
          restaurants.map((restaurant) => {
            return <Restaurant key={restaurant.id} {...restaurant} />;
          })
        ) : (
          <p>No restaurants available.</p>
        )}
      </div>
    </div>
  );
};

export default App;
