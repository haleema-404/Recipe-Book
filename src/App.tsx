import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Pages/Login";
import Registration from "./Pages/Registration";
import { AuthProvider } from "./Components/AuthContext";
import { PrivateRoutes } from "./Components/PrivateRoutes";
import Homepage from "./Pages/Homepage";
import Recipes from "./Pages/Recipes";

function App() {
  return (
    <>
    <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<PrivateRoutes />} >
              {/* <Route element={<Homepage />} path="/Homepage"></Route> */}
              <Route element={<Recipes />} path="/Homepage"></Route>
            </Route>
            {/* <Route element={<Homepage />} path="/Homepage"></Route> */}
            <Route element={<Registration />} path="/Registration"></Route>
            <Route element={<Login />} path="/Login"></Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
      {/* <Registration /> */}
      {/* <Login /> */}
    </>
  );
}

export default App;
