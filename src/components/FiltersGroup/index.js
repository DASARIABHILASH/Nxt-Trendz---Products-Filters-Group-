import './index.css'
import {BsSearch} from 'react-icons/bs'

const FiltersGroup = props => {
  const {
    changeInput,
    changeEnter,
    searchInput,
    ratingsList,
    ratingId,
    categoryId,
    clearA,
    categoryOptions,
    changeCategory,
    changeRating,
  } = props

  const renderRatingList = each1 => {
    const onActiveRating = () => changeRating(each1.ratingId)
    const isActive = each1.ratingId === ratingId
    const css = isActive ? 'active' : 'non'
    return (
      <li
        key={each1.ratingId}
        onClick={onActiveRating}
        className={`li2 ${css}`}
      >
        <img
          src={each1.imageUrl}
          className="rating1"
          alt={`rating ${each1.ratingId}`}
        />
        <p className={css}>{each1.ratingId} & up</p>
      </li>
    )
  }

  const renderRating = () => (
    <div>
      <h1 className="rating-heading">Rating</h1>
      <ul className="ul2">{ratingsList.map(each => renderRatingList(each))}</ul>
    </div>
  )

  const renderCategory = () => (
    <div>
      <h1 className="rating-heading1">Category</h1>
      <ul className="ul">
        {categoryOptions.map(each => {
          const isActive = each.categoryId === categoryId
          const css = isActive ? 'active' : 'non'
          return (
            <li
              key={each.categoryId}
              onClick={() => changeCategory(each.categoryId)}
              className={`li1 ${css}`}
            >
              <p className="h">{each.name}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
  const keyDown = event => {
    if (event.key === 'Enter') {
      changeEnter()
    }
  }
  const onChangeInput = event => {
    changeInput(event.target.value)
  }
  const renderSearch = () => (
    <div className="div">
      <input
        type="search"
        className="input1"
        value={searchInput}
        placeholder="Search"
        onChange={onChangeInput}
        onKeyDown={keyDown}
      />
      <BsSearch />
    </div>
  )
  const clear = () => {
    clearA()
  }
  return (
    <div className="filters-group-container">
      {renderSearch()}
      {renderCategory()}
      {renderRating()}
      <div>
        <button type="button" onClick={clear} className="btn">
          Clear Filters
        </button>
      </div>
    </div>
  )
}

export default FiltersGroup
