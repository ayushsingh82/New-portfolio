import Image from "next/image";

// [name, IATA code, home, logo file]
export const airlines = [
  ["IndiGo", "6E", "India", "6E.png"],
  ["Akasa Air", "QP", "India", "QP.png"],
  ["AirAsia", "AK", "Malaysia", "AK.png"],
  ["Scoot", "TR", "Singapore · flew Singapore → Thailand", "TR.png"],
  ["Vietjet Air", "VJ", "Vietnam", "VJ.png"],
  ["Singapore Airlines", "SQ", "Singapore", "SQ.png"],
  ["Malaysia Airlines", "MH", "Malaysia", "MH.png"],
  ["Air India", "AI", "India", "AI.png"],
  ["SpiceJet", "SG", "India", "SG.png"],
  ["Oman Air", "WY", "Oman", "WY.png"],
  ["Vistara", "UK", "India · merged into Air India in 2024", "UK.svg"],
];

export default function Airlines() {
  return (
    <ul className="airlines">
      {airlines.map(([name, code, home, logo], i) => (
        <li key={code} style={{ animationDelay: `${i * 70}ms` }}>
          <Image src={`/airlines/${logo}`} alt="" width={72} height={72} unoptimized />
          <div>
            <h2>{name}</h2>
            <p>{home}</p>
          </div>
          <b>{code}<span>✈</span></b>
        </li>
      ))}
    </ul>
  );
}
