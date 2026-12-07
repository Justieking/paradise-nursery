import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);

  // Общая сумма всех товаров в корзине
  const calculateTotalAmount = () =>
    cart.reduce((total, item) => total + item.cost * item.quantity, 0);

  // Общее количество растений в корзине
  const calculateTotalQuantity = () =>
    cart.reduce((total, item) => total + item.quantity, 0);

  // Промежуточный итог по одному растению
  const calculateTotalCost = (item) => item.cost * item.quantity;

  const handleContinueShopping = (e) => {
    onContinueShopping(e);
  };

  const handleCheckoutShopping = () => {
    alert('Скоро! (Coming Soon) Оформление заказа будет добавлено позже.');
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      // Количество дошло до нуля: убираем растение из корзины
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  return (
    <div className="cart-container">
      <h2 className="total_cart_amount">
        Общая сумма корзины: ${calculateTotalAmount()}
      </h2>
      <p className="cart-empty">Растений в корзине: {calculateTotalQuantity()}</p>

      {cart.length === 0 && <p className="cart-empty">Корзина пуста.</p>}

      <div>
        {cart.map((item) => (
          <div className="cart-item" key={item.name}>
            <img
              className="cart-item-image"
              src={item.image}
              alt={item.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = `https://picsum.photos/seed/${encodeURIComponent(item.name)}/400/300`;
              }}
            />
            <div className="cart-item-details">
              <h3 className="cart-item-name">{item.name}</h3>
              <p className="cart-item-cost">Цена за единицу: ${item.cost}</p>
              <div className="cart-item-quantity">
                <button
                  className="cart-item-button cart-item-button-dec"
                  onClick={() => handleDecrement(item)}
                >
                  -
                </button>
                <span className="cart-item-quantity-value">{item.quantity}</span>
                <button
                  className="cart-item-button cart-item-button-inc"
                  onClick={() => handleIncrement(item)}
                >
                  +
                </button>
              </div>
              <p className="cart-item-total">Итого: ${calculateTotalCost(item)}</p>
            </div>
            <button className="cart-item-delete" onClick={() => handleRemove(item)}>
              Удалить
            </button>
          </div>
        ))}
      </div>

      <div className="cart-actions">
        <button className="get-started-button1" onClick={handleContinueShopping}>
          Продолжить покупки
        </button>
        <button className="get-started-button1 checkout" onClick={handleCheckoutShopping}>
          Оформить заказ
        </button>
      </div>
    </div>
  );
}

export default CartItem;
