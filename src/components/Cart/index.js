import {useContext} from 'react'
import './index.css'

import CartContext from '../../context/CartContext'
import EmptyCartView from '../EmptyCart'
import Header from '../Header'
import CartListView from '../CartListView'

const Cart = () => {
  const {cartList, removeAllCartItems} = useContext(CartContext)

  return (
    <div className='cart-container'>
      <Header />
      <hr className='h-line' />
      <div className='content-cart'>
        {cartList.length === 0 ? (
          <EmptyCartView />
        ) : (
          <div className='cart-elements'>
            <h1 className='my-cart'>My Cart</h1>
            <button
              type='button'
              onClick={removeAllCartItems}
              className='remove-btn'
            >
              Remove All
            </button>
            <CartListView />
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart
