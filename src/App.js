// import Head from './components/Head';
// import Cards from './components/Cards';
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
// import StudentCounter from "./components/StudentCounter";
const About = lazy(() => import("./components/About"));
const Home = lazy(() => import("./components/Home"));
const Errors = lazy(() => import("./components/Errors"));
const Profile = lazy(() => import("./components/Profile"));
const Achievements = lazy(() => import("./components/Achievements"));
const ResItems = lazy(() => import("./components/ResItems"));
const Head = lazy(() => import("./components/Head"));
function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <h3
            style={{
              width: "100%",
              height: "100vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontFamily: '"Gill Sans", sans-serif',
            }}
          >
            Loading...
          </h3>
        }
      >
        <Head />
        {/* <StudentCounter /> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route
            path="res/:resId"
            element={
              <Suspense
                fallback={
                  <h3
                    style={{
                      width: "100%",
                      height: "100vh",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      fontFamily: '"Gill Sans", sans-serif',
                    }}
                  >
                    Loading items...
                  </h3>
                }
              >
                <ResItems />
              </Suspense>
            }
          />
          <Route path="*" element={<Errors />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
