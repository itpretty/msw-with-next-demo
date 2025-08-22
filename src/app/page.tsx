

"use client"
import VisitingCard from "@/common/component/visitingCard";
import { useEffect, useState } from "react";
import { fetchEventSource } from '@microsoft/fetch-event-source';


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
    const controller = new AbortController();
    const { signal } = controller;
    const getStream = async()=>{
      console.log("SSE starts")
      await fetchEventSource('/api/sse', {
        signal,
        async onopen(response) {
        if (response.ok) {
            console.log("SSE connected")
            return;
        } else if (response.status >= 400 && response.status < 500 && response.status !== 429) {
            // client-side errors are usually non-retriable
            throw new Error("SSE FatalError");
        } else {
            throw new Error("SSE RetriableError");
        }
    },
        onmessage(ev) {
            const data = JSON.parse(ev.data);
            console.log("SSE data: ", data);
            if (data.event === "error" ) {
              controller.abort();
              console.log("SSE error");
            }
            if (data.event === "done" ) {
              console.log("SSE done");
            }
            if (["done", "error"].includes(data.event)) {
              console.log("SSE closed");
              return;
            }
            // setMessages(prev => [...prev,data])
        },
        onerror(err){
          console.log("SSE error: ", err)
        }
      });
    };
    getStream();

    // const getData = async()=>{
    // const res = await fetch("/api/whoami");
    // const data = await res.json();
    // setUser(data.data);
    // }
    // getData();
  }, [])

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
     { /* user && <VisitingCard {...user} /> */ }
    </div>
  );
}
