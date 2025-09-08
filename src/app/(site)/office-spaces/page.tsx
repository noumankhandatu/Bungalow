import HeroSub from "@/components/shared/HeroSub";
import OfficeSpace from "@/components/Properties/OfficeSpaces";
import React from "react";
import { Metadata } from "next";
export const metadata: Metadata = {
    title: "Property List | Beyond",
};

const page = () => {
    return (
        <>
            <HeroSub
                title="Lands."
                description="Find lands for rent or sale — ideal for investment or development."
                badge="Properties"
            />
            <OfficeSpace />
        </>
    );
};

export default page;
