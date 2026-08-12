import React, { lazy, Suspense, useEffect, useState } from "react";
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
import UserContaxt from "./utils/UserContext";
// import Grocery from "./components/Grocery";
import { Provider } from "react-redux";
import appstore from "./utils/appstore";
import Cartdetails from "./components/Cartdetails";

const Grocery=lazy(()=>import("./components/Grocery"));


const App = () => {

  const [username,setUsername]=useState("HI");
  useEffect(()=>{
    const data={
      name:"Hariharan"
    }
    setUsername(data.name)
  },[])
  return (
    <Provider store={appstore}>
    <UserContaxt.Provider value={{initialName:username,setUsername}}> 
    <>
     {/* <UserContaxt.Provider value={{initialName:"Arun"}}>  */}
      <Header />
       {/* </UserContaxt.Provider> */}
      <Outlet />
      <Footer />
      
    </>
    </UserContaxt.Provider>
    </Provider>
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
        
    path:"/cartdetails",
    element:<Cartdetails />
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
