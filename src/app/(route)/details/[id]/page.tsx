

import DoctorDetails from "../_component/DoctorDetails";
import DoctorSuggestion from "../_component/DoctorSuggestion";

interface DetailsParams {
  id: string;
}

function Details({ params }: { params: DetailsParams }) {


console.log(params)

  return (
    <div className="p-5 md:px-20">
      <h2 className="font-bold text-[22px] text-orange-700">Details</h2>
      <div className="grid xl:grid-cols-4 grid-cols-1">
        <div className="col-span-3">
          {/* doctor datails */}
          <DoctorDetails params={+params.id}/>
        </div>
        <div>
          {/* doctor suggestions */}
          <DoctorSuggestion/>
          
        </div>
      </div>
    </div>
  )
}

export default Details
