import { useState } from "react";
import Breadcrumb from "./Breadcrumb";

export default function Products() {
  const [sizeFilter, setSizeFilter] = useState(null);
  const [colorFilter, setColorFilter] = useState(null);

  const dogsArray = [
    { size: "S", color: "white", image: "/small-white-dog.jpg", name: "Gigi", age: 1 },
    { size: "M", color: "white", image: "/medium-white-dog.jpg", name: "Tom", age: 2 },
    { size: "L", color: "white", image: "/big-white-dog.jpg", name: "Jake", age: 3 },
    { size: "S", color: "black", image: "/small-black-dog.jpg", name: "Hill", age: 1 },
    { size: "M", color: "black", image: "/medium-black-dog.jpg", name: "Jack", age: 2 },
    { size: "L", color: "black", image: "/big-black-dog.jpg", name: "Jones", age: 3 },
    { size: "S", color: "brown", image: "/small-brown-dog.jpg", name: "Herbert", age: 1 },
    { size: "M", color: "brown", image: "/medium-brown-dog.jpg", name: "Coco", age: 2 },
    { size: "L", color: "brown", image: "/big-brown-dog.jpg", name: "Benny", age: 3 },
  ];

  const filteredDogs = dogsArray.filter((dog) => {
    if (sizeFilter && dog.size !== sizeFilter) return false;
    if (colorFilter && dog.color !== colorFilter) return false;
    return true;
  });

  return (
    <div className="flex flex-col items-center p-2">
      <h1 className="p-4">Adopt Page</h1>
      <Breadcrumb sizeFilter={sizeFilter} colorFilter={colorFilter} />
      <main>
        <div className="relative grid grid-cols-5 gap-6 pb-32">
          {filteredDogs.map((dog) => (
            <div key={dog.name} className="bg-white rounded-lg p-3 shadow">
              <div className="w-[225px] rounded-md overflow-hidden">
                <img className="w-full" src={dog.image} alt="" />
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3">
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 text-sm">Name:</span>
                  <p className="text-center text-white bg-orange-900 border rounded-[4px] p-1.5 min-w-14 text-sm">{dog.name}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 text-sm">Size:</span>
                  <p className="text-center text-gray-700 bg-gray-100 rounded-[4px] p-1.5 min-w-14 text-sm">{dog.size}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 text-sm">Color:</span>
                  <p className="text-center text-gray-700 bg-gray-100 rounded-[4px] p-1.5 min-w-14 capitalize text-sm">{dog.color}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 text-sm">Age:</span>
                  <p className="text-center text-gray-700 bg-gray-100 rounded-[4px] p-1.5 min-w-14 text-sm">{`${dog.age} year${dog.age > 1 ? "s" : ""}`}</p>
                </div>
              </div>
            </div>
          ))}

          <div className="absolute bottom-0 left-0 p-1 translate-y-[110%]">
            <h2 className="mb-2">Filter by</h2>
            <div className="flex items-center mb-4">
              <h3 className="w-12">Size:</h3>
              <div className="flex gap-2">
                <button onClick={() => setSizeFilter(null)} className={`p-2 text-center rounded-md min-w-14 ${sizeFilter === null ? "bg-orange-900 text-white" : "bg-white text-black"}`}>All</button>
                <button onClick={() => setSizeFilter("S")} className={`p-2 text-center rounded-md min-w-14 ${sizeFilter === "S" ? "bg-orange-900 text-white" : "bg-white text-black"}`}>S</button>
                <button onClick={() => setSizeFilter("M")} className={`p-2 text-center rounded-md min-w-14 ${sizeFilter === "M" ? "bg-orange-900 text-white" : "bg-white text-black"}`}>M</button>
                <button onClick={() => setSizeFilter("L")} className={`p-2 text-center rounded-md min-w-14 ${sizeFilter === "L" ? "bg-orange-900 text-white" : "bg-white text-black"}`}>L</button>
              </div>
            </div>
            <div className="flex items-center">
              <h3 className="w-12">Color:</h3>
              <div className="flex gap-2">
                <button onClick={() => setColorFilter(null)} className={`p-2 text-center rounded-md min-w-14 ${colorFilter === null ? "bg-orange-900 text-white" : "bg-white text-black"}`}>All</button>
                <button onClick={() => setColorFilter("white")} className={`p-2 text-center rounded-md min-w-14 ${colorFilter === "white" ? "bg-orange-900 text-white" : "bg-white text-black"}`}>White</button>
                <button onClick={() => setColorFilter("brown")} className={`p-2 text-center rounded-md min-w-14 ${colorFilter === "brown" ? "bg-orange-900 text-white" : "bg-white text-black"}`}>Brown</button>
                <button onClick={() => setColorFilter("black")} className={`p-2 text-center rounded-md min-w-14 ${colorFilter === "black" ? "bg-orange-900 text-white" : "bg-white text-black"}`}>Black</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}