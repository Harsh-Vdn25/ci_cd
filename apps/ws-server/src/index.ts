import WebSocket, { WebSocketServer } from "ws";

const wss = new WebSocketServer({port:5000});

wss.on("connection",(ws)=>{
    ws.send("Hello bro");
})