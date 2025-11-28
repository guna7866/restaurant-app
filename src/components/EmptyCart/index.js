import {Link} from 'react-router-dom'
import './index.css'

const EmptyCartView = () => (
  <div className='cart-empty-view-container'>
    <img
      className='cart-empty-img'
      alt='cart empty'
      src='https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png'
    />
    <h1 className='cart-empty-heading'>Your Cart Is Empty</h1>
    <Link to='/'>
      <button type='button' className='shop-now-btn'>
        Order Now
      </button>
    </Link>
  </div>
)

export default EmptyCartView
