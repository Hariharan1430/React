import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MainContainer from "./components/MainContainer";
import { createBrowserRouter,RouterProvider,Outlet} from "react-router-dom";
import Contact from "./components/Contact";
import Error from "./components/Error";
import About from "./components/About";

const App = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};

const approuter=createBrowserRouter([
  {
    path:"/",
    element:<App />,
    children:[
      {
        
    path:"/contact",
    element:<Contact />
  },
   {
        
    path:"/about",
    element:<About />
  },
  {
        
    path:"/",
    element:<MainContainer />
  }
      
    ],
    errorElement: <Error />
  },
   
])

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={approuter} />);
