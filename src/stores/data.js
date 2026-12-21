import { defineStore } from 'pinia';

export const useDataStore = defineStore('dataStore', {

  state: () => {
    return {
      BASE_API: "https://www.themealdb.com/api/json/v1/1",
      errors: {},
      categories: [],
      byCategory: [],
      byMealId: [],
    }
  },

  actions: {

    async loadCategories() {
      const req = await fetch(`${this.BASE_API}/categories.php`);
      const res = await req.json();
      this.categories = res.categories ?? [];
    },

    async recipesByCategory(category) {
      const req = await fetch(`${this.BASE_API}/filter.php?c=${category}`);
      const res = await req.json();
      this.byCategory = res.meals ?? [];
    },

    async recipeByMealId(id) {
      const req = await fetch(`${this.BASE_API}/lookup.php?i=${id}`);
      const res = await req.json();
      const meal = res.meals?.[0];
      const ingredients = [];

      if (!meal) {
        this.byMealId = [];
        return;
      }

      for (let index = 1; index <= 20; index++) {
        const ingredient = (meal[`strIngredient${index}`] || '').trim();
        const measure = (meal[`strMeasure${index}`] || '').trim();
        if (ingredients) {
          if (ingredient !== '' && measure !== '') {
            ingredients.push({
              ingredient: ingredient,
              measure: measure
            });
          }
        }
      }

      this.byMealId = { ...meal, ingredients };

    }

  }

});
