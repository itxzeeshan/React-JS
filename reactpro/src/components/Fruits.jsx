import Fruit from "./Fruit";
export default function Fruits() {
  //   const fruits = ["Apple", "Mango", "Banana", "Orange", "Pineaple"];
  const fruits = [
    { name: "Apple", price: "10", emoji: "🍎", soldout: false },
    { name: "Banana", price: "2", emoji: "🍌", soldout: false },
    { name: "Orange", price: "5", emoji: "🍊", soldout: true },
    { name: "Mango", price: "7", emoji: "🥭", soldout: false },
    { name: "Pineaple", price: "8", emoji: "🍍", soldout: true },
  ];
  return (
    <div>
      <ul>
        {fruits.map((fruit) => (
          <Fruit
            key={Fruits.name}
            name={fruit.name}
            price={fruit.price}
            emoji={fruit.emoji}
            soldout={fruit.soldout}
          />
        ))}
      </ul>
    </div>
  );
}
