"use client";
import { axiosGlobal } from '@/app/utils/Api';
import { DataCategories, DataDoctors } from '@/types/data';
import { MapPin } from 'lucide-react';
import Image from 'next/image';
import React, { useEffect, useState } from 'react'
import BookAppointment from '../BookAppointment';


function DoctorDetails({ params = 1}) {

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

    if (!data || !data.doctors || !data.doctors.doctors) return <div className="h:[250px] bg-amber-100 w-full">loading...</div>


  const hasMatchingID = params
    ? data.doctors.doctors.some((item) => item.id === params)
    : true;

  return (
    <>
      {data.doctors.doctors.filter((item) => (params && hasMatchingID ? item.id === params : true)).map((item) =>
        <div key={item.id} className=' border-[1px] p-5 rounded-lg  grid grid-cols-1 md:grid-cols-3'>
          {/* doctor image*/}
          <div>
            <Image src={item.image}
              width={600}
              height={600}
              alt='image'
              className='rounded-lg  '
            />

          </div>

          {/* doctor info*/}
          <div className=' md:px-10 col-span-2 flex flex-col gap-4 items-baseline'>
            <h2 className='font-bold text-2xl mt-7'>{item.name}

            </h2>



            <h2 className='flex gap-2 text-gray-500'>
              <MapPin />
              <span>{item.address} </span>

            </h2>

            <h2 className='text-orange-700 bg-amber-100 rounded-full font-medium p-2'>{item.category}</h2>

            <BookAppointment />

            <div>
        
        <h1 className='text-[25px] font-bold'>About</h1>
        <p className='text-gray-500'>specializing in {item.category}</p>
        </div> 

          </div>

        </div>
      )}

    </>
  )
}

export default DoctorDetails
