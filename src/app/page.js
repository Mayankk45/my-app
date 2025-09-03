import React from "react";
import Footer from "./pages/footer/page";
import Navbar from "./pages/navbar/page";
import Home from "./pages/Home/page";

const page = () => {
    return (
        <div>
            <Navbar />
            <Home />
            <Footer />
        </div>
    );
};

export default page;
