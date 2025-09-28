import { createBrowserRouter } from "react-router";
import RootLayout from "../RootLayout/RootLayout";
import Home from "../pages/Home";
import Work from "../pages/Work";
import Skill from "../pages/Skill";
import Contact from "../pages/Contact";
import About from "../pages/About";

const router = createBrowserRouter([
  {
    path: "/",
    element:<RootLayout/>,
    children: [
      {
        path: "/",
        element: <Home/>,
      },
      {
        path: "about",
        element: <About/>,
      },
      {
        path: "work",
        element: <Work/>,
      },
      {
        path: "skills",
        element: <Skill/>,
      },
      {
        path: "contact",
        element: <Contact/>,
      }
    ],
  },
]);

export default router;
