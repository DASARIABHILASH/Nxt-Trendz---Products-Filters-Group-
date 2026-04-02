import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'

import FiltersGroup from '../FiltersGroup'
import ProductCard from '../ProductCard'
import ProductsHeader from '../ProductsHeader'

import './index.css'

const categoryOptions = [
  {
    name: 'Clothing',
    categoryId: '1',
  },
  {
    name: 'Electronics',
    categoryId: '2',
  },
  {
    name: 'Appliances',
    categoryId: '3',
  },
  {
    name: 'Grocery',
    categoryId: '4',
  },
  {
    name: 'Toys',
    categoryId: '5',
  },
]

const sortbyOptions = [
  {
    optionId: 'PRICE_HIGH',
    displayText: 'Price (High-Low)',
  },
  {
    optionId: 'PRICE_LOW',
    displayText: 'Price (Low-High)',
  },
]

const ratingsList = [
  {
    ratingId: '4',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-four-stars-img.png',
  },
  {
    ratingId: '3',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-three-stars-img.png',
  },
  {
    ratingId: '2',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-two-stars-img.png',
  },
  {
    ratingId: '1',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-one-star-img.png',
  },
]
const SConstent = {
  initial: 'INITIAL',
  process: 'PROCESS',
  fail: 'FAIL',
  success: 'SUCCESS',
}
class AllProductsSection extends Component {
  state = {
    productsList: [],
    isLoading: false,
    activeOptionId: sortbyOptions[0].optionId,
    categoryId: '',
    ratingId: '',
    searchInput: '',
    api: SConstent.initial,
  }

  componentDidMount() {
    this.getProducts()
  }

  fail = () => (
    <div>
      <h1>Failure</h1>
    </div>
  )

  getProducts = async () => {
    this.setState({
      api: SConstent.process,
    })
    const jwtToken = Cookies.get('jwt_token')
    const {categoryId, ratingId, searchInput, activeOptionId} = this.state
    // TODO: Update the code to get products with filters applied
    const apiUrl = `https://apis.ccbp.in/products?sort_by=${activeOptionId}&category=${categoryId}&title_search=${searchInput}&rating=${ratingId}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const updatedData = fetchedData.products.map(product => ({
        title: product.title,
        brand: product.brand,
        price: product.price,
        id: product.id,
        imageUrl: product.image_url,
        rating: product.rating,
      }))

      this.setState({
        productsList: updatedData,
        api: SConstent.success,
      })
    } else {
      this.setState({
        api: SConstent.fail,
      })
    }
  }

  changeSortby = activeOptionId => {
    this.setState({activeOptionId}, this.getProducts)
  }

  renderProductsList = () => {
    const {productsList, activeOptionId} = this.state
    const h = productsList.length > 0
    // TODO: Add No Products View
    return h ? (
      <div className="all-products-container">
        <ProductsHeader
          activeOptionId={activeOptionId}
          sortbyOptions={sortbyOptions}
          changeSortby={this.changeSortby}
        />

        <ul className="products-list">
          {productsList.map(product => (
            <ProductCard productData={product} key={product.id} />
          ))}
        </ul>
      </div>
    ) : (
      <div className="div5">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-no-products-view.png"
          alt="no products"
          className="logo3"
        />
        <h1>No Products Found</h1>
        <p>We could not find any products. Try other filters.</p>
      </div>
    )
  }

  renderLoader = () => (
    <div className="products-loader-container">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  // TODO: Add failure view

  renderfail = () => (
    <div className="div5">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-products-error-view.png"
        alt="products failure"
        className="logo3"
      />
      <h1>Oops! Somethins Went Wrong</h1>
      <p>
        We have there some proble is no products there so check another section
        please
      </p>
    </div>
  )

  clearALL = () => {
    this.setState(
      {categoryId: '', ratingId: '', searchInput: ''},
      this.getProducts,
    )
  }

  changeCategory = categoryId => {
    this.setState({categoryId}, this.getProducts)
  }

  changeRating = ratingId => {
    this.setState({ratingId}, this.getProducts)
  }

  changeInput = searchInput => {
    this.setState({searchInput})
  }

  changeEnter = () => {
    this.getProducts()
  }

  allProductLists = () => {
    const {api} = this.state
    switch (api) {
      case SConstent.success:
        return this.renderProductsList()
      case SConstent.fail:
        return this.renderfail()
      case SConstent.process:
        return this.renderLoader()
      default:
        return null
    }
  }

  render() {
    const {ratingId, categoryId, searchInput} = this.state
    return (
      <div className="all-products-section">
        {/* TODO: Update the below element */}
        <FiltersGroup
          searchInput={searchInput}
          ratingsList={ratingsList}
          categoryId={categoryId}
          ratingId={ratingId}
          changeInput={this.changeInput}
          changeEnter={this.changeEnter}
          categoryOptions={categoryOptions}
          changeCategory={this.changeCategory}
          changeRating={this.changeRating}
          clearA={this.clearALL}
        />

        {this.allProductLists()}
      </div>
    )
  }
}

export default AllProductsSection
