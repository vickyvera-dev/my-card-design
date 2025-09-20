import { useState } from "react";
/*import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'*/

function App() {
  /*const [count, setCount] = useState(0)*/
  return (
    <div>
      <h1 className="bg-green-900 text-white p-10 my-5 mx-20 rounded-full text-center font-extrabold text-5xl">
        Hello World
      </h1>
      <p
        className="bg-orange-400 text-blue-800 py-10 pl-16 my-5 mx-20 rounded-tr-2xl rounded-bl-2xl x"
        style={{ fontFamily: "'Courier New',poppins" }}
      >
        this is a paragraph
      </p>
      <CardDesign />
    </div>
  );
}

export default App;
function CardDesign() {
  return (
    <div className="grid grid-cols-12 gap-2">
      
      <div className="col-span-3 border-2 border-amber-500 rounded-2xl p-3">
        <div className="flex justify-center">
          <img src="/images/candy.jpeg" alt="Cake" className="w-50 h-50" />
        </div>
        
        <div className="bg-blue-800 text-white p-5 rounded-lg mt-3">
          <h1 className="text-2xl font-bold">Candy Cake</h1>
          <p>
            Lorem, ipsum dolor sit amet{" "}
            <span className="font-bold text-2xl text-amber-400">
              consectetur adipisicing elit.
            </span>{" "}
            Nisi labore earum repellendus suscipit! Nemo recusandae, veritatis
            similique laborum illum harum ullam debitis dolores velit quis
            dolore eius iure fuga. Officiis!
          </p>
          <button className="bg-amber-400 text-white py-2 px-4 rounded-lg">Order Now</button>
          <span className="text-amber-400 ml-5">Price: $15</span>
        </div>
      </div>

      <div className="col-span-3 border-2 border-amber-500 rounded-2xl p-3">
        <div className="flex justify-center">
          <img src="/images/cake.jpeg" alt="Cake" className="w-50 h-50" />
        </div>

        <div className="bg-blue-800 text-white p-5 rounded-lg mt-3">
          <h1 className="text-2xl font-bold">Chocolate Cake</h1>
        <p>
          Lorem, ipsum dolor sit amet{" "}
          <span className="font-bold text-2xl text-amber-400">
            consectetur adipisicing elit.
          </span>{" "}
          Nisi labore earum repellendus suscipit! Nemo recusandae, veritatis
          similique laborum illum harum ullam debitis dolores velit quis dolore
          eius iure fuga. Officiis!
        </p>
        <button className="bg-amber-400 text-white py-2 px-4 rounded-lg">Order Now</button>
        <span className="text-amber-400 ml-5">Price: $20</span>
        </div>
      </div>

      <div className="col-span-3 border-2 border-amber-500 rounded-2xl p-3">
        <div className="flex justify-center">
          <img src="/images/cookies.jpeg" alt="Cake" className="w-50 h-50" />
        </div>

        <div className="bg-blue-800 text-white p-5 rounded-lg mt-3">
          <h1 className="text-2xl font-bold">Cookies Cake</h1>
        <p>
          Lorem, ipsum dolor sit amet{" "}
          <span className="font-bold text-2xl text-amber-400">
            consectetur adipisicing elit.
          </span>{" "}
          Nisi labore earum repellendus suscipit! Nemo recusandae, veritatis
          similique laborum illum harum ullam debitis dolores velit quis dolore
          eius iure fuga. Officiis!
        </p>
        <button className="bg-amber-400 text-white py-2 px-4 rounded-lg">Order Now</button>
        <span className="text-amber-400 ml-5">Price: $5</span>
        </div>       
      </div>

      <div className="col-span-3 border-2 border-amber-500 rounded-2xl p-3">
        <div className="flex justify-center">
          <img src="/images/cream.jpeg" alt="Cake" className="w-50 h-50" />
        </div>

        <div className="bg-blue-800 text-white p-5 rounded-lg mt-3">
          <h1>Creamy Cake</h1>
          <p>
            Lorem, ipsum dolor sit amet{" "}
            <span className="font-bold text-2xl text-amber-400">
              consectetur adipisicing elit.
            </span>{" "}
            Nisi labore earum repellendus suscipit! Nemo recusandae, veritatis
            similique laborum illum harum ullam debitis dolores velit quis
            dolore eius iure fuga. Officiis!
          </p>
          <button className="bg-amber-400 text-white py-2 px-4 rounded-lg">Order Now</button>
          <span className="text-amber-400 ml-5">Price: $90</span>
        </div>
      </div>
    </div>
  );
}
