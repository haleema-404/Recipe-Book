import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Pages/Login";
import Registration from "./Pages/Registration";
import { AuthProvider } from "./Components/AuthContext";
import { PrivateRoutes } from "./Components/PrivateRoutes";
// import Homepage from "./Pages/Homepage";
import Recipes from "./Pages/Recipes";
import Mealplanner from "./Pages/MealPlanner";
import Shoppinglist from "./Pages/ShoppingList";
import Favourites from "./Pages/Favourites";
import Addrecipe from "./Pages/AddRecipe";
import Instructions from "./Pages/Instructions";

function App() {
  return (
    <>
    <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<PrivateRoutes />} >
              {/* <Route element={<Homepage />} path="/Homepage"></Route> */}
              <Route element={<Recipes />} path="/Homepage"></Route>
              <Route element={<Mealplanner />} path="/Mealplanner"></Route>
              <Route element={<Shoppinglist />} path="/Shoppinglist"></Route>
              <Route element={<Favourites />} path="/Favourites"></Route>
              <Route element={<Addrecipe />} path="/Addrecipe"></Route>
            </Route>
            {/* <Route element={<Homepage />} path="/Homepage"></Route> */}
            <Route element={<Registration />} path="/Registration"></Route>
            <Route element={<Login />} path="/Login"></Route>
            <Route element={<Instructions />} path="/AddRecipe/Instructions"></Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
      {/* <Registration /> */}
      {/* <Login /> */}
    </>
  );
}

export default App;
