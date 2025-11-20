import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider, Route
} from "react-router-dom";
import Tax from "./Screens/Tax";
import Basic from "./Screens/Basic";
import BBBEE from "./Screens/BBBEE";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
    <Route index='/Tax' element={<Tax />} />
    <Route path='/Tax' element={<Tax />} />
    <Route path='/Basic' element={<Basic />} />
    <Route path='/BBBEE' element={<BBBEE />} />
    </>
  )
)

const App = () => {
  return (
    <>
      <RouterProvider router={router} />
    </>
    )
}

export default App