<script module>
  import { io } from "socket.io-client";
  import { dev } from "$app/env";
  import { browser } from "$app/env";

  export const connected = $state({ value: false });
  //get continent actually now gets the closest server
 async function getContinent() {
 
    return "NA";
  }
const continent = browser ? getContinent() : null;
  console.log("Selected region:", continent);

  const url = dev
    ? "http://192.168.0.19:3068"
    :  "https://test-api.blxm.me"
    
  export const socket = io(url, {
    path: "/hackameter",
    autoConnect: true,
    transports: ["websocket"],
  });

  setTimeout(() => {
    if (!socket.connected) {
      console.error(
        "Socket connection failed to ",
        url,
        " Please check your internet connection or try a vpn to connect to the other server again later.",
      );
      connected.value = false;
    }
  }, 5000);
  socket.on("connect", () => {
    console.log("Connected to server via socket.io");
    connected.value = true;
  });
  socket.on("alert", (msg) => {
    console.log(msg);
  });
</script>
