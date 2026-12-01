"use client";
import { SearchMainContainer } from "@/components/search/Search_main_container";
import { useParams } from "next/navigation";

export default function Page() {
   
  return (
    <div className="flex flex-wrap justify-center ">
      <SearchMainContainer />
    </div>
  );
}
