import './index.css'

const DishCategoryTab = ({menuData, isActiveTab, onChangeTabId}) => {
  const {menu_category: menuCategory, menu_category_id: menuCategoryId} =
    menuData

  return (
    <li className='menu-item'>
      <button
        type='button'
        onClick={() => onChangeTabId(menuCategoryId)}
        className={`tab-btn ${isActiveTab ? 'active-tab-text' : ''}`}
      >
        <p className='tab-name' value={menuCategory}>
          {menuCategory}
        </p>
      </button>
    </li>
  )
}

export default DishCategoryTab
