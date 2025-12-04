import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { Layout } from "./layout/Layout"
import ErrorPage from "./pages/ErrorPage"
import { Main } from "./pages/MainPage"
import { Quiz } from "./pages/Quiz"


const App = () => {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          element: <Main />
        },
        {
          path:"quiz/:title",
          element:<Quiz/>
        }
      ]
    }
  ])

  return <RouterProvider router={routes} />
}

export default App
