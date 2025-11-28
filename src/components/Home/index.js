import './index.css'
import Loader from 'react-loader-spinner'
import {Component} from 'react'
import Header from '../Header'
import DishCategoryTab from '../DishCategoryTab'
import DishItem from '../DishItem'

const STATES = {
  LOADING: 'LOADING',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
}

class Home extends Component {
  state = {
    status: STATES.LOADING,
    activeTabId: '11',
    data: [],
  }

  async componentDidMount() {
    try {
      const response = await fetch(
        'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
      )
      const json = await response.json()
      this.setState({data: json, status: STATES.SUCCESS})
    } catch {
      this.setState({status: STATES.FAILURE})
    }
  }

  changeTab = id => this.setState({activeTabId: String(id)})

  renderLoader = () => (
    <div className='loader-container'>
      <Loader type='ThreeDots' color='#0b69ff' height='50' width='50' />
    </div>
  )

  renderSuccess = () => {
    const {data, activeTabId} = this.state
    const menuList = data[0]?.table_menu_list ?? []

    const activeCategory = menuList.find(
      each => String(each.menu_category_id) === activeTabId,
    )

    const dishes =
      activeCategory?.category_dishes?.map(d => ({
        dishId: d.dish_id,
        dishName: d.dish_name,
        dishImage: d.dish_image,
        dishPrice: d.dish_price,
        dishDescription: d.dish_description,
        dishCalories: d.dish_calories,
        dishCurrency: d.dish_currency,
        dishAvailability: d.dish_Availability,
        addonCat: d.addonCat,
      })) ?? []

    return (
      <>
        <Header />

        <ul className='tabs-container'>
          {menuList.map(each => (
            <DishCategoryTab
              key={each.menu_category_id}
              isActiveTab={String(each.menu_category_id) === activeTabId}
              menuData={each}
              onChangeTabId={this.changeTab}
            />
          ))}
        </ul>

        <ul className='dish-items-containers'>
          {dishes.map(dish => (
            <DishItem key={dish.dishId} dish={dish} />
          ))}
        </ul>
      </>
    )
  }

  render() {
    const {status} = this.state

    return (
      <div className='home-main-container'>
        {status === STATES.LOADING && this.renderLoader()}
        {status === STATES.SUCCESS && this.renderSuccess()}
        {status === STATES.FAILURE && (
          <h1 className='failure-mesg'>Failed To Load...</h1>
        )}
      </div>
    )
  }
}

export default Home
