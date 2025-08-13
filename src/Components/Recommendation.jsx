import React, { useState } from "react";

import "../Styles/Recommendation.css";

import Destination1 from "../assets/Destination1.jpg";
import Destination2 from "../assets/Destination2.jpg";
import Destination3 from "../assets/Destination3.jpg";
import Destination4 from "../assets/Destination4.jpg";
import Destination5 from "../assets/Destination5.jpg";
import Destination6 from "../assets/Destination6.jpg";
import info1 from "../assets/info1.png";
import info2 from "../assets/info2.png";
import info3 from "../assets/info3.png";

function Recommendation() {
  const [active, setActive] = useState();

  const data = [
    {
      image: Destination1,
      title: "Fairy Meadows",
      subTitle: "Fairy Meadows is a lush, green grassland in the Diamer District of Gilgit-Baltistan, Pakistan, known for its stunning views of Nanga Parbat, the ninth-highest mountain in the world. ",
      cost: "20,000",
      duration: "Approx 3 day trip",
    },
    {
      image: Destination2,
      title: "Hunza Valley",
      subTitle: "Hunza Valley is the prime attraction for tourists as it offers spectacular sceneries of mountains. Tourists can witness high peaks of 7000m such as Lady Finger and Ultar.",
      cost: "15,000",
      duration: "Approx 3 day trip",
    },
    {
      image: Destination3,
      title: "Skardu",
      subTitle: "Skardu, along with Gilgit, is a major tourism, trekking and expedition hub in Gilgit–Baltistan. The mountainous terrain of the region, which includes four of the world's.",
      cost: "30,000",
      duration: "Approx 5 day trip",
    },
    {
      image: Destination4,
      title: "Neelum Valey",
      subTitle: "Neelum Valley, also known as Neelam Valley, is a breathtaking region in Azad Kashmir, Pakistan, renowned for its lush green landscapes, towering mountains, and crystal-clear rivers.",
      cost: "8,000",
      duration: "Approx 2 day trip",
    },
    {
      image: Destination5,
      title: "Sawat",
      subTitle: "Swat is nicknamed the Switzerland of Pakistan due to its stunning natural beauty, featuring snow-capped mountains, lush valleys, and clear rivers, similar to the landscape of Switzerland.",
      cost: "15,400",
      duration: "Approx 4 day trip",
    },
    {
      image: Destination6,
      title: "Kumrat Valley",
      subTitle: "Kumrat is covered with green pastures and snow-clad mountains. The river Panjkora, foggy mounds and forests are attractions of the region. These forests serve as habitats for variety of flora and fauna.",
      cost: "11,000",
      duration: "Approx 3 day trip",
    },
  ];

  const packages = [
    "The Weekend Break",
    "The Package Holiday",
    "The Group Tour",
    "Long Term Slow Travel",
  ];

  return (
    <section id="recommendation" className="recommendation">
      <div className="title">
        <h1>Recommend</h1>
        <div className="CategoryBar">
          <ul>
            {packages.map((pkg, index) => {
              return (
                <li
                  key={index}
                  className={active === index + 1 ? "Active" : ""}
                  onClick={() => setActive(index + 1)}>
                  {pkg}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="recommendationBox">
        {data.map((item, index) => {
          return (
            <div key={index} className="box">
              <div className="image">
                <img src={item.image} alt={item.title} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.subTitle}</p>

              <div className="price">
                <div>
                  <img src={info1} alt="Information icon 1" />
                  <img src={info2} alt="Information icon 2" />
                  <img src={info3} alt="Information icon 3" />
                </div>
                <p>Rs {item.cost}</p>
              </div>

              <div className="details">
                <p>500 kms</p>
                <p>{item.duration}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Recommendation;
