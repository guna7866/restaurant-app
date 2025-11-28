import {AiFillCloseCircle} from 'react-icons/ai'
import {useContext} from 'react'
import CartContext from '../../context/CartContext'
import './index.css'

const CartItem = ({cartItemDetails}) => {
  const {removeCartItem, incrementCartItemQuantity, decrementCartItemQuantity} =
    useContext(CartContext)

  const {
    dishId,
    dishName,
    dishImage,
    dishCalories,
    dishCurrency,
    dishPrice,
    quantity,
  } = cartItemDetails

  const remove = () => removeCartItem(dishId)
  const increment = () => incrementCartItemQuantity(dishId)
  const decrement = () =>
    quantity < 2 ? remove() : decrementCartItemQuantity(dishId)

  return (
    <li className='cart-item'>
      <img className='cart-product-image' src={dishImage} alt={dishName} />
      <div className='cart-item-details-container'>
        <div className='cart-product-title-brand-container'>
          <p className='cart-product-title'>{dishName}</p>
          <p className='cart-product-brand cart-calories'>
            {dishCalories} Calories
          </p>
        </div>
        <div className='cart-quantity-container'>
          <button
            onClick={increment}
            type='button'
            data-testid='plus'
            className='quantity-controller-button'
          >
            +
          </button>
          <p className='cart-quantity'>{quantity}</p>
          <button
            onClick={decrement}
            type='button'
            data-testid='minus'
            className='quantity-controller-button'
          >
            -
          </button>
        </div>
        <div className='total-price-remove-container'>
          <p className='cart-total-price'>
            {dishCurrency} {dishPrice * quantity}/-
          </p>
          <button
            className='remove-button'
            type='button'
            data-testid='remove'
            onClick={remove}
          >
            Remove
          </button>
        </div>
      </div>
      <button
        className='delete-button'
        type='button'
        data-testid='remove'
        onClick={remove}
      >
        <AiFillCloseCircle color='#616E7C' size={20} />
      </button>
    </li>
  )
}

export default CartItem
