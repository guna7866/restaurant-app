import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import './index.css'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    showSubmitError: false,
    errorMsg: '',
  }

  handleChange = event => {
    this.setState({[event.target.id]: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}

    const response = await fetch('https://apis.ccbp.in/login', {
      method: 'POST',
      body: JSON.stringify(userDetails),
    })

    const data = await response.json()
    response.ok
      ? this.onSubmitSuccess(data.jwt_token)
      : this.onSubmitFailure(data.error_msg)
  }

  renderInputField = (id, label, type) => (
    <>
      <label className='input-label' htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        className={`${id}-input-field`}
        placeholder={label.charAt(0) + label.slice(1).toLowerCase()}
        value={this.state[id]}
        onChange={this.handleChange}
      />
    </>
  )

  render() {
    const {showSubmitError, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken) return <Redirect to='/' />

    return (
      <div className='login-form-container'>
        <img
          src='https://res.cloudinary.com/dnwwyvtjx/image/upload/v1707810453/food-img_lv5w4z.jpg'
          className='login-website-logo-mobile-img'
          alt='website logo'
        />
        <img
          src='https://res.cloudinary.com/dnwwyvtjx/image/upload/v1707810453/food-img_lv5w4z.jpg'
          className='login-img'
          alt='website login'
        />
        <form className='form-container' onSubmit={this.submitForm}>
          <h1 className='logo-heading'>UNI Resto Cafe</h1>
          <div className='input-container'>
            {this.renderInputField('username', 'USERNAME', 'text')}
          </div>
          <div className='input-container'>
            {this.renderInputField('password', 'PASSWORD', 'password')}
          </div>
          <button type='submit' className='login-button'>
            Login
          </button>
          {showSubmitError && <p className='error-message'>*{errorMsg}</p>}
        </form>
      </div>
    )
  }
}

export default LoginForm
