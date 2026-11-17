"use client";
import { SearchMainContainer } from "@/components/filter_searching/Search_main_container";
import { useParams } from "next/navigation";

export default function Page() {
   
  return (
    <div className="flex flex-wrap justify-center ">
      <SearchMainContainer />
    </div>
  );
}
