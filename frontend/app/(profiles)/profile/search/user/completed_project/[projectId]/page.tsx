"use client"
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useParams } from "next/navigation";
import React from "react";

const Page = () => {
 const params = useParams();
  const projectId = params?.projectId as string;
 const {user} = useAppUserData()
console.log(user.developerProjectsDetails);
  return (
    <div className="py-12">
     {/* <DeveloperAccountCompletedProject data={} />  */}
    </div>
  );
};

export default Page;