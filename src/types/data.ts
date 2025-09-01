
export interface Categories {
  id: number;
  name: string;
  icon: string;
}

export interface DataCategories {
  category: Categories[];
}

export interface Doctors {
  id: number,
  name: string,
  address: string,
  category: string,
  phone: string,
  image: string
}
export interface DataDoctors {
  doctors: Doctors[];
}

