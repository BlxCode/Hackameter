<script>

    import {socket} from "./initiateSocket.svelte"

    async function requestLeaderboardData() {
        socket.emit("request_leaderboard_data");
        socket.once("leaderboard_data", (data) => {
            console.log("Received leaderboard data:", data);
            // Handle the received leaderboard data here
        });
    }
</script>