"use client";
import { DataCategories, DataDoctors } from "@/types/data";
import { useEffect, useState } from "react";
import { axiosGlobal } from "@/app/utils/Api";
import Image from "next/image";
import Link from "next/link";


function DoctorSuggestion() {

  const [data, setData] = useState<{ categories: DataCategories; doctors: DataDoctors } | null>(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const doctorData = await axiosGlobal()
        setData(doctorData)
      } catch (error) {
        console.error("wrong in get data", error);

      }
    }
    fetchData();
  }, [])

    if (!data || !data.doctors || !data.doctors.doctors) return <div className="h:[250px] bg-amber-100 w-full"> </div>


  return (
    <div>
      <div className="grid-cols-1 md:grid-cols-3 p-3">
      <h2 className="font-bold text-xl text-orange-700">Doctor Suggestion</h2>
        {data.doctors.doctors.slice(0,5).map((item) =>
          <div key={item.id} className="border-[1px] rounded-lg p-3 m-3 flex">
              <Image src={item.image} alt=""
              width={70}
              height={70}
              className="rounded-full" />
            <div className="items-baseline flex flex-col">
              <span className="text-orange-700 bg-amber-100 rounded-full p-1 text-[12px] font-bold">{item.category}</span>
              <span className="mt-2">{item.name}</ span>
              <Link href={`/details/${item.id}`} >
                <h2 className="border-[2px] p-1 border-orange-600 rounded-full font-medium mt-2 hover:bg-orange-600 hover:text-white cursor-pointer hover:scale-90 transition-all ease-in-out">Book Now</h2>
              </Link>
            </div>
          </div>

        )}
      </div>
    </div>
  )
}

export default DoctorSuggestion
