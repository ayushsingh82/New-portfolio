import Airlines from "./airlines/Airlines";
import Countries from "./countries/Countries";

export default function Travel() {
  return (
    <section id="travel" className="route">
      <h2>Seven countries and counting</h2>
      <Countries />
      <div id="airlines">
        <h2>Airlines I’ve flown</h2>
        <Airlines />
      </div>
    </section>
  );
}
