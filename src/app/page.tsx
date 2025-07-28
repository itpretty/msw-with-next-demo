

"use client"
import VisitingCard from "@/common/component/visitingCard";
import { useEffect, useState } from "react";


type UserType = {
  name: string;
  work: string;
  email: string;
  telephone: string;
  location: string;
  image: string;
}

export default  function Home() {
  const [user, setUser] = useState<UserType | null>(null);

  useEffect(()=>{
    const getData = async()=>{
    const res = await fetch("/api/whoami");
    const data = await res.json();
    setUser(data.data);
    }
    getData();
  }, [])

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
     { user && <VisitingCard {...user} />}
    </div>
  );
}
