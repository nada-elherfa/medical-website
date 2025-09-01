"use client";
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { LoginLink, LogoutLink, useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs"
import { useEffect } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"



export default function Header() {

  const { user } = useKindeBrowserClient()

  useEffect(() => {
    console.log(user)
  }, [user])

  const Menu = [
    {
      id: 1,
      name: "Home",
      path: "/"
    },
    {
      id: 2,
      name: "Explore",
      path: "/"
    },
    {
      id: 3,
      name: "Contant Us",
      path: "/"
    }
  ]





  return (
    <div className="flex items-center justify-between p-3 shadow-sm">
      <div className="flex items-center gap-10">
        <Image src={"/assets/image/logo.png"} width={90} height={90} alt="" />

        <ul className="md:flex gap-8 hidden">
          {Menu.map((item, index) => (
            <Link key={index} href={item.path} >
              <li className="font-medium hover:text-orange-500 cursor-pointer hover:scale-105 transition-all">{item.name}</li>
            </Link>
          ))}
        </ul>
      </div>

      {user ?

        <Popover>
          <PopoverTrigger>
            <Image src={"/assets/image/user.png"} alt={""} width={40} height={40} className="rounded-full"/>
          </PopoverTrigger>
          <PopoverContent className="w-45 flex flex-col">
            <ul>
              <li className="p-1 hover:bg-amber-200 hover:rounded-lg"><LogoutLink>Logout</LogoutLink></li>
            </ul>
          </PopoverContent>
        </Popover>


        : <LoginLink>
          <Button>Get Started</Button>
        </LoginLink>}





    </div>
  )
}
