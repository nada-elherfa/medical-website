'use client';
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image";
import { DataCategories, DataDoctors } from "@/types/data"
import { axiosGlobal } from "../utils/Api"
import { useEffect, useState } from "react"
import Link from "next/link";


function CategorySearch() {

  const [data, setData] = useState<{ categories: DataCategories; doctors: DataDoctors } | null>(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const categoryData = await axiosGlobal()
        setData(categoryData)
      } catch (error) {
        console.error("wrong in get data" , error);
        
      }
    }
    fetchData();
  }, [])
  
    if (!data || !data.doctors || !data.doctors.doctors) return <div className="h:[250px] bg-amber-100 w-full animate-pulse">loading...</div>



  return (
    <div className="mb-10 items-center flex flex-col">
      <h2 className="font-bold text-4xl mb-7"><span className="text-orange-700">Search</span> Categories</h2>

      <div className="grid grid-cols-2 lg:grid-cols-6 md:grid-cols-3 mt-8 ">    
        {data.categories.category.map((item) => (
          <Link href={`/search/${item.name}`} key={item.id} className="flex flex-col text-center items-center p-5 bg-amber-200 m-2 rounded-lg hover:scale-110 transition-all ease-in-out cursor-pointer">
            <Image src={item.icon} alt={item.name} width={70} height={70}/>
            <label htmlFor="">
              {item.name}
            </label>
          </Link>
        ))}
        </div>
    </div>
  )
}

export default CategorySearch
