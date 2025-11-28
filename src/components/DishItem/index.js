import './index.css'
import CartContext from '../../context/CartContext'

const DishItem = ({dish}) => (
  <CartContext.Consumer>
    {({
      cartList,
      addCartItem,
      incrementCartItemQuantity,
      decrementCartItemQuantity,
    }) => {
      const exists = cartList.find(item => item.dishId === dish.dishId)

      const quantity = exists?.quantity ?? 0

      const handleIncrement = () => {
        exists
          ? incrementCartItemQuantity(dish.dishId)
          : addCartItem({...dish, quantity: 1})
      }

      const handleDecrement = () => {
        if (!exists || quantity < 1) return
        decrementCartItemQuantity(dish.dishId)
      }

      const handleAddToCart = () => {
        if (!exists) addCartItem({...dish, quantity: 1})
      }

      return (
        <li className='dish-item-card'>
          <div className='circle-content-card'>
            <div className='dish-name-container'>
              <div className='box'>
                <p className='circle' />
              </div>
              <h1 className='name'>{dish.dishName}</h1>
            </div>
            <div className='content-div'>
              <p className='money'>
                {dish.dishCurrency} {dish.dishPrice}
              </p>
              <p className='description'>{dish.dishDescription}</p>
              <p className='calories-num'>{dish.dishCalories} Calories</p>
              {dish.dishAvailability ? (
                <div className='qunatity-control-card'>
                  <button
                    type='button'
                    data-testid='plus'
                    className='control'
                    onClick={handleIncrement}
                  >
                    +
                  </button>
                  <p className='qunatity' value={quantity}>
                    {quantity}
                  </p>
                  <button
                    type='button'
                    data-testid='minus'
                    className='control'
                    onClick={handleDecrement}
                  >
                    -
                  </button>
                </div>
              ) : (
                <p className='not-availble'>Not available</p>
              )}

              {dish.addonCat.length > 0 && (
                <p className='customization-text'>Customizations available</p>
              )}
              {dish.dishAvailability && (
                <button
                  type='button'
                  className='add-to-cart'
                  onClick={handleAddToCart}
                >
                  ADD TO CART
                </button>
              )}
            </div>
          </div>

          <div className='cal-img-card'>
            <img
              alt={dish.dishName}
              src={dish.dishImage}
              className='dish-img'
            />
          </div>
        </li>
      )
    }}
  </CartContext.Consumer>
)

export default DishItem
