
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const registration =
        await navigator.serviceWorker.register("./sw.js");

      console.log(
        "BLOX DEV Service Worker registered!",
        registration.scope
      );
    } catch (error) {
      console.error(
        "BLOX DEV Service Worker registration failed:",
        error
      );
    }
  });
}
