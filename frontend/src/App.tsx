
import { Routes, Route } from "react-router-dom";

// #layouts - Import layouts
import MainLayout from "./layouts/MainLayout";

// #pages - Import pages
import Homepage from "./pages/homepage/HomePage";
import PopularClasses from "./pages/PopularClasses/PopularClasses";
import Schedule from "./pages/schedule/Schedule";
import Search from "./pages/search/Search";
import MySchedule from "./pages/mySchedule/MySchedule";
import Login from "./pages/login/Login";
import Profile from "./pages/profile/Profile";

// #component - Main application routing
const App = () => {
    return (
        <Routes>

            {/* #parent - Main layout */}
            <Route element={<MainLayout />}>

                {/* #child - Homepage */}
                <Route
                    path="/"
                    element={<Homepage />}
                />


                {/* #child - Popular classes */}
                <Route
                    path="/popular-classes"
                    element={<PopularClasses />}
                />


                {/* #child - Schedule */}
                <Route
                    path="/schedule"
                    element={<Schedule />}
                />


                {/* #child - Search */}
                <Route
                    path="/search"
                    element={<Search />}
                />


                {/* #child - My Schedule */}
                <Route
                    path="/my-schedule"
                    element={<MySchedule />}
                />


                {/* #child - Login (also creates the account on first login) */}
                <Route
                    path="/login"
                    element={<Login />}
                />


                {/* #child - Static profile, shown after login */}
                <Route
                    path="/profile"
                    element={<Profile />}
                />

            </Route>

        </Routes>
    );
};

export default App;
