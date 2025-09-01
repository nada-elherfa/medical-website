"use client";

import { DataCategories, DataDoctors } from "@/types/data";
import { useEffect, useState } from "react";
import { axiosGlobal } from "../utils/Api";
import Image from "next/image";
import Link from "next/link";




function DoctorList({ heading = "Popular Doctors" }) {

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

  const hasMatchingCategory = heading
    ? data.doctors.doctors.some((item) => item.category === heading)
    : true;

  return (
    <div>
      <h2 className="font-bold text-xl text-orange-700">{heading}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 mt-8">
        {data.doctors.doctors.filter((item) => (heading && hasMatchingCategory ? item.category === heading : true)).map((item) =>

          <div key={item.id} className="border-[1px] rounded-lg p-3 m-3">
            <div className="lg:px-10"><Image src={item.image} alt=""
              width={500}
              height={200}
              className="h-[200px] w-full object-cover" /></div>

            <div className="items-baseline flex flex-col mt-4">
              <h2 className="text-orange-700 bg-amber-100 rounded-full p-2 font-bold">{item.category}</h2>
              <h2 className="mt-2"><span className="text-orange-700">Name: </span>{item.name}</h2>
              <h2 className="mt-2"><span className="text-orange-700">Address: </span>{item.address}</h2>
              <h2 className="mt-2"><span className="text-orange-700">Phone: </span>{item.phone}</h2>
              <Link href={`/details/${item.id}`} >
                <h2 className="border-[2px] p-2 border-orange-600 rounded-full font-bold mt-2 hover:bg-orange-600 hover:text-white cursor-pointer hover:scale-110 transition-all ease-in-out">Book Now</h2>
              </Link>
            </div>
          </div>

        )}
      </div>
    </div>
  )
}

export default DoctorList
