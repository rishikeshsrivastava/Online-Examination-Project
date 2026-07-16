import ThreeBackground from "./Pages/LandingPage";
import {createBrowserRouter, RouterProvider } from 'react-router-dom'
import Dashboard from "./Pages/Dashboard"
import ExamPage from "./Pages/ExamPage";
import AvailableExams from "./Pages/AvailableExams";
import ResultPage from "./Pages/ResultPage";
import LoadingScreen from "./Pages/LoadingScreen";

const router = createBrowserRouter([
    {
        path: '/',
        element: <ThreeBackground />
    },
    {
        path: '/dashboard',
        element: <Dashboard />
    },
    {
    path: '/exam/:subject',
    element: <ExamPage />
    },
    {
        path: '/availableexams',
        element: <AvailableExams />
    },
    {
    path: '/result',
    element: <ResultPage />
    },
    {
    path: '/loadingscreen',
    element: <LoadingScreen />
    }

]);

function App() {
    return (
        <>

            <RouterProvider router={router} />
        </>
    );
}

export default App;