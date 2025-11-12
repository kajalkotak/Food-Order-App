//Meals.js

import { useState, useEffect } from "react";
import MealItem from "./MealItem";

function Meals() {
  const [meals, setMeals] = useState([]);

  // useEffect runs after the component first renders

  useEffect(() => {
    // Step 1: Fetch data from a local file (we’ll make it soon)
    fetch("/meals.json")
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setMeals(data);
      });
  }, []);

  return (
    <section className="p-4">
      <h2 className="text-xl font-semibold mb-2">Available Meals</h2>
      <ul>
        {meals.map((meal) => (
          <MealItem
            key={meal.id}
            id={meal.id}
            name={meal.name}
            description={meal.description}
            category={meal.category}
            price={meal.price}
          />
        ))}
      </ul>
    </section>
  );
}

export default Meals;
