import {
  http, HttpResponse,
} from "msw";

export const handlers = [
  http.get(`/api/whoami`, () => {
    return HttpResponse.json({
      status: 200,
      data: {
        name: 'Jane Doe',
        email: 'JaneDoe@example.com',
        telephone: '1234567890',
        work: 'XYZ tech',
        location: 'New York',
        image: 'https://randomuser.me/api/portraits/women/79.jpg',

      },
    });
  }),

  http.post("/createUser", ()=>{
    return HttpResponse.json({
      status: 200,
    });
  }),

  http.get("/userList", ()=>{
    return HttpResponse.json({
      status: 200,
      data: [
        {
          name: 'Jane Doe',
          email: 'JaneDoe@example.com',
        },
        {
          name: 'John Doe',
          email: 'JohnDoe@example.com',
        },
      ],
     })
  }),

  // SSE (Server-Sent Events) handler
  http.get("/api/sse", () => {
    const stream = new ReadableStream({
      start(controller) {
        let counter = 0;
        
        const sendEvent = () => {
          const data = {
            id: counter,
            message: `Server message ${counter}`,
            timestamp: new Date().toISOString(),
            type: 'update'
          };
          
          const eventData = `data: ${JSON.stringify(data)}\n\n`;
          controller.enqueue(new TextEncoder().encode(eventData));
          
          counter++;
          
          if (counter < 10) {
            setTimeout(sendEvent, 1000); // Send event every second
          } else {
            // Send final event and close
            controller.enqueue(new TextEncoder().encode('data: {"type":"close","message":"Stream ended"}\n\n'));
            controller.close();
          }
        };
        
        // Send initial event
        sendEvent();
      }
    });
    
    return new HttpResponse(stream, {
      status: 200,
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Cache-Control'
      }
    });
  })
]