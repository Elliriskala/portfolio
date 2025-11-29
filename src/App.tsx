import { FaArrowRight } from "react-icons/fa";

export default function App() {
  const works = [
    {
      title: "Three.js Basics",
      img: "./images/week1.png",
      link: "https://users.metropolia.fi/~ellinor/XR/week1/",
    },
    {
      title: "Three.js + Models",
      img: "./images/week2.png",
      link: "https://users.metropolia.fi/~ellinor/XR/week2/",
    },
    {
      title: "Three.js + Grabbing",
      img: "./images/week3.png",
      link: "https://users.metropolia.fi/~ellinor/XR/week3/",
    },
    {
      title: "Three.js Physics + Teleport",
      img: "./images/week4-5.png",
      link: "https://users.metropolia.fi/~ellinor/XR/week4-5/",
    },
    {
      title: "Modelviewer",
      img: "./images/week6.png",
      link: "https://users.metropolia.fi/~ellinor/XR/week6/model3/",
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-(--dark) to-(--mantle) flex flex-col items-center pb-16">
      <header className="w-full text-center p-6 my-4">
        <h1 className="text-3xl font-bold mb-2">Kurssi Portfolio</h1>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full px-4">
        {works.map((work, idx) => (
          <div
            key={idx}
            className="bg-(--nomand) rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition transform hover:-translate-y-2 flex flex-col items-center"
          >
            <h2 className="text-xl font-semibold my-4 text-center px-4 text-(--dark)">
              {work.title}
            </h2>
            <img
              src={work.img}
              alt={work.title}
              className="w-full h-56 object-cover"
            />
            <a
              href={work.link}
              target="_blank"
              className="flex flex-row items-center justify-between gap-2 mb-4 bg-(--mantle) px-6 py-2 rounded-xl hover:bg-(--dark) transition font-medium hover:scale-105 my-6"
            >
              Siirry katsomaan
              <FaArrowRight />
            </a>
          </div>
        ))}
      </section>

      <section className="mt-16 flex flex-col items-center">
        <h2 className="text-3xl font-bold my-4">Blender 3D malli</h2>
        <img
          src="./images/snowman.png"
          className="w-150 h-150 object-cover rounded-2xl shadow-2xl my-4"
        />
      </section>
    </div>
  );
}
