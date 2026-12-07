import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

// Запасная картинка, если основная не загрузилась
const fallbackImage = (seed) => `https://picsum.photos/seed/${encodeURIComponent(seed)}/400/300`;

// Растения сгруппированы по категориям: 3 категории по 6 растений
const plantsArray = [
  {
    category: 'Воздухоочищающие растения',
    plants: [
      {
        name: 'Сансевиерия',
        image: 'https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg',
        description: 'Вырабатывает кислород ночью и очищает воздух.',
        cost: 15,
      },
      {
        name: 'Хлорофитум',
        image: 'https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg',
        description: 'Поглощает формальдегид и ксилол из воздуха.',
        cost: 12,
      },
      {
        name: 'Спатифиллум',
        image: 'https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg',
        description: 'Удаляет плесень и летучие органические соединения.',
        cost: 18,
      },
      {
        name: 'Нефролепис',
        image: 'https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg',
        description: 'Увлажняет воздух и удаляет токсины.',
        cost: 20,
      },
      {
        name: 'Фикус каучуконосный',
        image: 'https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg',
        description: 'Легко ухаживать, хорошо очищает воздух.',
        cost: 17,
      },
      {
        name: 'Алоэ вера',
        image: 'https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg',
        description: 'Очищает воздух, сок помогает при ожогах.',
        cost: 14,
      },
    ],
  },
  {
    category: 'Ароматические растения',
    plants: [
      {
        name: 'Лаванда',
        image: 'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=600',
        description: 'Успокаивающий аромат, снимает стресс.',
        cost: 20,
      },
      {
        name: 'Жасмин',
        image: 'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?w=600',
        description: 'Сладкий аромат, улучшает настроение.',
        cost: 18,
      },
      {
        name: 'Розмарин',
        image: 'https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg',
        description: 'Бодрящий аромат, пригодится на кухне.',
        cost: 15,
      },
      {
        name: 'Мята',
        image: 'https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg',
        description: 'Освежающий аромат, отпугивает насекомых.',
        cost: 12,
      },
      {
        name: 'Мелисса',
        image: 'https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg',
        description: 'Лимонный аромат, снимает напряжение.',
        cost: 14,
      },
      {
        name: 'Гиацинт',
        image: 'https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg',
        description: 'Яркие цветы с насыщенным ароматом.',
        cost: 22,
      },
    ],
  },
  {
    category: 'Неприхотливые растения',
    plants: [
      {
        name: 'Замиокулькас',
        image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=600',
        description: 'Переносит тень и редкий полив.',
        cost: 25,
      },
      {
        name: 'Эпипремнум',
        image: 'https://cdn.pixabay.com/photo/2018/11/15/10/32/plants-3816945_1280.jpg',
        description: 'Растёт почти при любом освещении.',
        cost: 10,
      },
      {
        name: 'Аспидистра',
        image: 'https://cdn.pixabay.com/photo/2017/02/16/18/04/cast-iron-plant-2072008_1280.jpg',
        description: 'Выдерживает холод, сухой воздух и полутень.',
        cost: 19,
      },
      {
        name: 'Суккуленты',
        image: 'https://cdn.pixabay.com/photo/2016/11/21/16/05/cacti-1846147_1280.jpg',
        description: 'Засухоустойчивы, бывают самых разных форм.',
        cost: 9,
      },
      {
        name: 'Аглаонема',
        image: 'https://cdn.pixabay.com/photo/2014/10/10/04/27/aglaonema-482915_1280.jpg',
        description: 'Красивые пёстрые листья, любит полутень.',
        cost: 16,
      },
      {
        name: 'Толстянка',
        image: 'https://cdn.pixabay.com/photo/2017/02/10/12/03/crassula-2055138_1280.jpg',
        description: 'Денежное дерево, поливать раз в 2 недели.',
        cost: 13,
      },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  // Общее количество товаров для значка корзины
  const calculateTotalQuantity = () =>
    cartItems.reduce((total, item) => total + item.quantity, 0);

  // Растение уже в корзине? (кнопка становится неактивной)
  const isInCart = (name) => cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    if (e) e.preventDefault();
    setShowCart(false);
  };

  const handleImageError = (e, name) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallbackImage(name);
  };

  return (
    <div>
      {/* Навигационная панель: видна и на странице растений, и в корзине */}
      <nav className="navbar">
        <div className="navbar-brand" onClick={handleHomeClick}>
          <span style={{ fontSize: '2rem' }}>🌿</span>
          <div>
            <h3>Paradise Nursery</h3>
            <small>Where Green Meets Serenity</small>
          </div>
        </div>
        <div className="navbar-links">
          <a href="#" onClick={handleHomeClick}>Главная</a>
          <a href="#" onClick={handlePlantsClick}>Растения</a>
          <a href="#" className="cart-link" onClick={handleCartClick} aria-label="Корзина">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{calculateTotalQuantity()}</span>
          </a>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-container">
          {plantsArray.map((group) => (
            <section key={group.category}>
              <h2 className="category-title">{group.category}</h2>
              <div className="product-grid">
                {group.plants.map((plant) => {
                  const added = isInCart(plant.name);
                  return (
                    <div className="product-card" key={plant.name}>
                      <img
                        src={plant.image}
                        alt={plant.name}
                        onError={(e) => handleImageError(e, plant.name)}
                      />
                      <h3 className="product-title">{plant.name}</h3>
                      <p className="product-description">{plant.description}</p>
                      <p className="product-cost">${plant.cost}</p>
                      <button
                        className={`product-button ${added ? 'added-to-cart' : ''}`}
                        disabled={added}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {added ? 'Добавлено в корзину' : 'Добавить в корзину'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
