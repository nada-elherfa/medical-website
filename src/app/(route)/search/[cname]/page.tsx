import DoctorList from "@/app/_component/DoctorList";
import React from "react"

interface SearchParams {
  cname: string;
}

function Search({ params }: { params: SearchParams }) {



  return (
    <div>
      <DoctorList heading={params.cname}/>
    </div>
  )
}

export default Search
