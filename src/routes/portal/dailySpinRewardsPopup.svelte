<script>
import darkVid from "#lib/assets/darkModeChestAnim.mp4";
import lightVid from "#lib/assets/lightModeChestAnim.mp4";
    let isDarkMode = $state(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
let videoUrl = $derived(
    isDarkMode
      ? darkVid
      : lightVid,
  );
</script>

<video autoplay muted playsinline>
  <source src={videoUrl} type="video/mp4" />
</video>