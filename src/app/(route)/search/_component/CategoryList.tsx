"use client";
import { axiosGlobal } from '@/app/utils/Api';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from '@/components/ui/command';
import { DataCategories, DataDoctors } from '@/types/data';
import Image from 'next/image';
import Link from 'next/link';

import React, { useEffect, useState } from 'react'

function CategoryList() {


  const [data, setData] = useState<{ categories: DataCategories; doctors: DataDoctors } | null>(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const categoryData = await axiosGlobal()
        setData(categoryData)
      } catch (error) {
        console.error("wrong in get data", error);

      }
    }
    fetchData();
  }, [])

    if (!data || !data.doctors || !data.doctors.doctors) return <div className="h:[250px] bg-amber-100 w-full">loading...</div>


  return (
    <div className='h-screen flex flex-col mt-5'>
      <Command>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            {data.categories.category.map((item) => (

              <CommandItem key={item.id} >
                <Link href={`/search/${item.name}`} className='p-2 flex gap-2 w-full '>
                 <Image src={item.icon} alt={''} width={20} height={20}/> 
                 <label htmlFor="">{item.name}</label>
                </Link>
                </CommandItem>
            ))}

          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  )
}

export default CategoryList
