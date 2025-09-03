"use client";
import { useParams } from "next/navigation";
import React from "react";

const page = () => {
    const { productId } = useParams();

    return <div>This is (dynamic route) single product: {productId}</div>;
};

export default page;
