import { useState } from "react";

type Props = {
  image: string;
  firstname: string;
  lastname: string;
};

function Avatar({ image, firstname, lastname }: Props) {
  const [donutCount, setDonutCount] = useState(0);

  function eatDonut() {
    setDonutCount(donutCount + 1);
  }

  return (
    <section className="avatar">
      <img src={image} alt={firstname} />
      <h2>{firstname} {lastname}</h2>
      <button onClick={eatDonut}>Eat !</button>
      <span> {donutCount} 🍩 consommé{donutCount > 1 ? "s" : ""}{donutCount > 1 ? ". Please, don't stop!" : ""}</span>
    </section>
  );
}

export default Avatar;
