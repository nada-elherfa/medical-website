import axios from "axios";
import { DataCategories } from "@/types/data";
import { DataDoctors } from "@/types/data";

interface CombinedData {
  categories: DataCategories;
  doctors: DataDoctors;
  
}






export const axiosGlobal = async (): Promise<CombinedData> => {
  try {
    const getCategories = await axios.get<DataCategories>("http://localhost:3000/json/category.json");
    const getDoctors = await axios.get<DataDoctors>("http://localhost:3000/json/doctor.json");
    
    return {
      categories: getCategories.data,
      doctors: getDoctors.data,
    };


  } catch (error) {
    console.error("wrong in get data", error)
    return {
      categories: { category: [] },
      doctors: { doctors: [] },
    };
  }
}