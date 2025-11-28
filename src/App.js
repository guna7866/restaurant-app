import {BrowserRouter, Switch, Route} from 'react-router-dom'
import {useState} from 'react'
import './App.css'

import Home from './components/Home'
import Cart from './components/Cart'
import LoginForm from './components/LoginFrom'
import ProtectedRoute from './components/ProtectedRoute'

import CartContext from './context/CartContext'

const App = () => {
  const [cartList, setCartList] = useState([])

  const removeAllCartItems = () => setCartList([])

  const removeCartItem = id =>
    setCartList(prev => prev.filter(each => each.dishId !== id))

  const addCartItem = item => {
    setCartList(prev => {
      const existingItem = prev.find(each => each.dishId === item.dishId)
      if (existingItem) {
        return prev.map(each =>
          each.dishId === item.dishId
            ? {...each, quantity: each.quantity + item.quantity}
            : each,
        )
      }
      return [...prev, item]
    })
  }

  const incrementCartItemQuantity = id =>
    setCartList(prev =>
      prev.map(each =>
        each.dishId === id ? {...each, quantity: each.quantity + 1} : each,
      ),
    )

  const decrementCartItemQuantity = id =>
    setCartList(prev =>
      prev.map(each =>
        each.dishId === id
          ? {...each, quantity: Math.max(each.quantity - 1, 1)}
          : each,
      ),
    )

  return (
    <CartContext.Provider
      value={{
        cartList,
        addCartItem,
        removeAllCartItems,
        removeCartItem,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
      }}
    >
      <BrowserRouter>
        <Switch>
          <Route exact path='/login' component={LoginForm} />
          <ProtectedRoute exact path='/' component={Home} />
          <ProtectedRoute exact path='/cart' component={Cart} />
        </Switch>
      </BrowserRouter>
    </CartContext.Provider>
  )
}

export default App
