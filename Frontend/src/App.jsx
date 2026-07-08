import ThreeBackground from "./Pages/LandingPage";
import {createBrowserRouter, RouterProvider } from 'react-router-dom'
import Dashboard from "./Pages/Dashboard"

const router = createBrowserRouter([
    {
        path: '/',
        element: <ThreeBackground />
    },
    {
        path: '/dashboard',
        element: <Dashboard />
    }

]);

function App() {
    return (
        <>
            {/* <ThreeBackground /> */}
            <RouterProvider router={router} />
        </>
    );
}

export default App;