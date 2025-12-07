import Product from './Product';
import Alert from './Alert';
import Button from './Button';
import UserMenu from './UserMenu';

import CatInfo from './CatInfo/CatInfo';

import cats from '../cats.json';

// 1. Імпортуємо функцію useState
import { useState } from 'react';

import ClickCounter from './ClickCounter';

export default function App() {
  // const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
  //   console.log('Clicked!', event);
  //   console.log('Target:', event.target); // сам <button>
  // };

  // 2. Оголошуємо стан clicks
  const [clicks, setClicks] = useState(0);

  const handleClick = () => {
    // 3. Використовуємо setClicks для зміни стану clicks
    setClicks(clicks + 1);
  };

  return (
    <>
      <button onClick={handleClick}>Current: {clicks}</button>

      <h1>Best selling</h1>
      <Product
        name="Tacos With Lime"
        imgUrl="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?w=640"
        price={10.99}
      />
      <Product
        name="Fries and Burger"
        imgUrl="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?w=640"
        price={14.29}
      />
      <Alert />
      <Alert type="success" />
      <Alert type="error" />

      <Button variant="primary" text="Login" />
      <Button variant="secondary" text="Follow" />

      <UserMenu name="Svitlana" />

      {cats.map(cat => (
        <CatInfo
          key={cat.id}
          name={cat.name}
          age={cat.age}
          image={cat.image}
          available={cat.available}
        />
      ))}

      {/* <CatInfo
        name="Sir Pounce-a-lot"
        age={5}
        image="https://cataas.com/cat/says/Meow"
        available={false}
      />
      <CatInfo
        name="Meowzilla"
        age={2}
        image="https://cataas.com/cat/says/Roar"
        available={false}
      /> */}

      <ClickCounter />
      <ClickCounter />
    </>
  );
}
