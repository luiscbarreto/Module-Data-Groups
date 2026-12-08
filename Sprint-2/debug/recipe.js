// Predict and explain first...

// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?
/* I think it will not log the values inside of the array as it would be necessary to go through all the items
to be able to log them one by one.*/

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};

console.log(`${recipe.title} serves ${recipe.serves}
ingredients:`);

for (const item of Object.values(recipe.ingredients)) {
  console.log(item);
}
