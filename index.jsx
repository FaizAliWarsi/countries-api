import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router-dom";
import { RouterProvider } from "react-router-dom";

import App from './App.jsx'
import Home from './components/Home.jsx'
import Error from './components/Error.jsx';
import CountryDetail from './components/CountryDetail.jsx';
import Contact from './components/Contact.jsx';

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        errorElement: <Error />,
        children: [
            { path: "/", element: <Home /> },
            { path: "/:country", element: <CountryDetail /> },
            { path: "/contacts", element: <Contact /> },
        ]
    },
    { path: "/support", element: <h1>Support</h1> },
]);

const root = createRoot(document.querySelector('#root'));

root.render(
    <>
        {/* <RouterProvider router={router} /> */}
        <RouterProvider router={router} future={{ v7_startTransition: true, }} />
        {/* <App /> */}
    </>
)