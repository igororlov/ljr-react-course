import MenuItem from "../MenuItem/MenuItem";
import Review from "../Review/Review";

const Restaurant = ({ name, menu, reviews }) => {
  return (
    <div>
      <h2>{name}</h2>
      <h3>Menu</h3>
      <ul>
        {menu.map((item) => (
          <MenuItem key={item.id} {...item} />
        ))}
      </ul>
      <h3>Reviews</h3>
      <ul>
        {reviews.map((review) => (
          <Review key={review.id} {...review} />
        ))}
      </ul>
      <hr></hr>
    </div>
  );
};

export default Restaurant;
