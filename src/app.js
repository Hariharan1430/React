import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MainContainer from "./components/MainContainer";
import { createBrowserRouter,RouterProvider,Outlet} from "react-router-dom";
import Contact from "./components/Contact";
import Error from "./components/Error";
import About from "./components/About";
import ResturantCard from "./components/ResturantCard";
import Shimmer from "./components/shimmer";
// import Grocery from "./components/Grocery";

const Grocery=lazy(()=>import("./components/Grocery"));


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
  },
   {
        
    path:"/grocery",
    element:<Suspense fallback={<Shimmer></Shimmer>}><Grocery /></Suspense>
  },
  {
        
    path:"/resturant/:resid",
    element:<ResturantCard />
  }
      
    ],
    errorElement: <Error />
  },
   
])

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={approuter} />);
