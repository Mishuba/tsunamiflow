import { maxwell } from "./TFN/maxwell.js";
import { TFwordMishuba } from "./TFN/T/Objects/Objects.js";
//https://www.paypal.com/ncp/payment/E2YDEVFU4MDU8
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(reg => console.log("SW registered:", reg))
      .catch(err => console.error("SW registration failed:", err));
  });
}

document.addEventListener("DOMContentLoaded", async (event) => {

  const SoundsContext = new (window.AudioContext || window.webkitAudioContext)();

  /*
  flowOscillator.type = "sine";
  flowOscillator.frequency.setValueAtTime(440, SoundsContext.currentTime);
  flowOscillator.start();
  
  */

  /*
const indexdb = {
  name: ,
  keyPath: ,

}

//dbstores: indexdb

*/
  const TsunamiController = new maxwell({
    MasterSoundsContext: SoundsContext,
  });

  TsunamiController.site.EnHword(TFwordMishuba);
  //adding words to array list for the word of the day.

  //checking word array list words.
  for (let i = 0; i < TsunamiController.site.WordOfTheDayArray.length; i++) {
    console.log(`suppose tfo be word ${TsunamiController.site.WordOfTheDayArray[i].word}`);
  };

  TsunamiController.onDomEvent("DOMContentLoaded");
  window.ControlMishuba = TsunamiController;

  // Example usage:
  TsunamiController.apiRequest({ method: 'GET' }, async (msg) => {
    switch (msg) {
      case "Server is active.":
        console.log(msg);
        TsunamiController.OnServerReady();
        break;
      default:
        console.log(msg);
        break;
    }
  });
});