import * as model from './model.js';
import RecipeView from './views/recipView.js'; // Importing the RecipeView class
import searchView from './views/searchView.js'; // Importing the RecipeView class
import PaginationView from './views/pagintionView.js';
import bookMarkView from './views/bookMarkView.js';
import AddRecipView from './views/AddRecipView.js';

import 'core-js/stable'; // Polyfills for ES6 features
import 'regenerator-runtime/runtime'; // Polyfills for async/await
import searchView from './views/searchView.js';
import resultView from './views/resultView.js';
import ResultView from './views/resultView.js';
import { async } from 'regenerator-runtime';
// console.log(icons); // Just for testing

// const recipeContainer = document.querySelector('.recipe');

// NEW API URL (instead of the one shown in the video)
// https://forkify-api.jonas.io

///////////////////////////////////////
// console.log(` This is the controller.js file!`);

// if (module.hot) {
//   module.hot.accept();
// }

const controlRecipes = async function () {
  try {
    const id = window.location.hash.slice(1);

    if (!id) return; // Exit if no ID is found in the URL

    RecipeView.renderSpinner();

    resultView.update(model.getSearchResultsPage());
    bookMarkView.update(model.state.bookmarks);

    // 1 Loading recipe
    await model.loadRecipe(id);
    const recipe = model.state.recipe;
    RecipeView.render(model.state.recipe);

    // 2 Rendering recipe
  } catch (err) {
    console.log(err);

    RecipeView.renderError();
    // alert(err);
  }
};

// controlRecipes();

const controlSearchResults = async function () {
  try {
    ResultView.renderSpinner();
    // console.log(resultView);

    const query = searchView.getQuery();
    if (!query) return; // Exit if no query is provided

    // 1. Load search results
    await model.loadSearchResults(query);

    // 2. Render results
    // ResultView.render(model.state.search.results);
    ResultView.render(model.getSearchResultsPage());

    PaginationView.render(model.state.search); // Render pagination
  } catch (err) {
    console.error(`${err} 💥💥💥💥💥`);
    // RecipeView.renderError();
  }
};

const controlPagintion = function (goToPage) {
  ResultView.render(model.getSearchResultsPage(goToPage));

  PaginationView.render(model.state.search); // Render pagination
};

const controlServing = function (newServings) {
  model.updatServings(newServings);

  // RecipeView.render(model.state.recipe);
  RecipeView.update(model.state.recipe);
};

const controlAddBokkMark = function () {
  if (!model.state.recipe.bookmarked) model.addBookMark(model.state.recipe);
  else model.deleteBookmark(model.state.recipe.id);
  RecipeView.update(model.state.recipe);

  bookMarkView.render(model.state.bookmarks);
};

const controlBookMarks = function () {
  bookMarkView.render(model.state.bookmarks);
};

const controlAddRecipe = async function (newRecipe) {
  try {
    AddRecipView.renderSpinner();

    await model.uploadRecipe(newRecipe);

    RecipeView.render(model.state.recipe);

    AddRecipView.renderMessage();

    bookMarkView.render(model.state.bookmarks);

    window.history.pushState(null, '', `#${model.state.recipe.id}`);

    setTimeout(function () {
      AddRecipView.toggleWindow();
    }, 2000);
  } catch (err) {
    console.error(err);
    AddRecipView.renderError(err.message);
  }
};

const init = function () {
  RecipeView.addHandlerRender(controlRecipes);
  RecipeView.addHandlerUpdateServings(controlServing);
  RecipeView.addHandelerBookMark(controlAddBokkMark);
  searchView.addHandlerSearch(controlSearchResults);
  PaginationView.addHandlerClick(controlPagintion);
  bookMarkView.addHandlerRender(controlBookMarks);
  AddRecipView.addHandlerUpload(controlAddRecipe);
};

init();

// window.addEventListener('hashchange', controlRecipes);
// window.addEventListener('load', controlRecipes);
