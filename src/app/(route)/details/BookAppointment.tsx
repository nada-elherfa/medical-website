"use client";
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useEffect, useState } from "react"


interface TimeSlot {
  time: string;
}



function BookAppointment() {


  const [date, setDate] = useState<Date | undefined>(new Date())
  const [timeSlot, setTimeSlot] = useState<TimeSlot[]>([])
  const [selectedTime, setSelectedTime] = useState<string>()



  const getTime = () => {
    const timeList = []

    for (let i = 10; i <= 12; i++) {
      timeList.push({
        time: i + ":00 AM"
      })

      timeList.push({
        time: i + ":30 AM"
      })
    }

    for (let i = 1; i <= 5; i++) {
      timeList.push({
        time: i + ":00 BM"
      })

      timeList.push({
        time: i + ":30 BM"
      })
    }
    setTimeSlot(timeList)

  }

  useEffect(() => {
    getTime()
  }, [])




  const pastDay = (day: Date) => {
    return day < new Date()
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="rounded-full">Book Appointment</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Book Appointment</DialogTitle>
          <DialogDescription>

          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="flex">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-lg border"
              disabled={pastDay}
            />
          </div>
          <div className="mt-3 md:mt-0">
            <div className="grid grid-cols-3 gap-3 border border-lg p-3">
              {timeSlot.map((item, index) => (
                <h2
                  key={index}
                  onClick={() => setSelectedTime(item.time)}
                  className={`border p-2 rounded-full text-center hover:bg-amber-200 hover:text-orange-800 cursor-pointer ${item.time === selectedTime && "bg-amber-200"}`}
                >
                  {item.time}
                </h2>
              ))}
            </div>
          </div>
        </div>
        <Button disabled={!(date && selectedTime)}>Book Appointment</Button>
      </DialogContent>
    </Dialog>
  )
}

export default BookAppointment
