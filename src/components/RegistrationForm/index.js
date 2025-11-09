import {Component} from 'react'

class RegistrationForm extends Component {
  state = {
    firstName: '',
    lastName: '',
    isSubmit: false,
    firstNameError: false,
    lastNameError: false,
  }

  onChangeFirstName = event => {
    this.setState({
      firstName: event.target.value,
    })
  }

  onChangeLastName = event => {
    this.setState({
      lastName: event.target.value,
    })
  }

  onBlurFirstName = event => {
    const {firstName} = this.state
    if (firstName.length === 0) {
      this.setState({
        firstName: event.target.value,
        firstNameError: true,
      })
    } else {
      this.setState({
        firstName: event.target.value,
        firstNameError: false,
      })
    }
  }

  onBlurLastName = event => {
    const {lastName} = this.state
    if (lastName.length === 0) {
      this.setState({
        lastName: event.target.value,
        lastNameError: true,
      })
    } else {
      this.setState({
        lastName: event.target.value,
        lastNameError: false,
      })
    }
  }

  onSubmitForm = event => {
    event.preventDefault()
    const {firstName, lastName} = this.state
    const isFirstNameEmpty = firstName.trim() === ''
    const isLastNameEmpty = lastName.trim() === ''

    if (!isFirstNameEmpty && !isLastNameEmpty) {
      this.setState({
        isSubmit: true,
        firstNameError: false,
        lastNameError: false,
      })
    } else {
      this.setState({
        firstNameError: isFirstNameEmpty,
        lastNameError: isLastNameEmpty,
      })
    }
  }

  resetForm = () => {
    this.setState({
      firstName: '',
      lastName: '',
      isSubmit: false,
      firstNameError: false,
      lastNameError: false,
    })
  }

  renderErrorMsgElement = () => <p className="text-danger m-1">Required</p>

  renderSuccessElement = () => (
    <div className="shadow d-flex flex-column justify-content-center align-items-center p-5 w-50">
      <img
        src="https://assets.ccbp.in/frontend/react-js/success-icon-img.png"
        alt="success"
        className="w-25"
      />
      <p className="text-info fw-bold fs-4 mt-3">Submitted Successfully</p>
      <button
        type="button"
        className="btn btn-primary mt-2"
        onClick={this.resetForm}
      >
        Submit Another Response
      </button>
    </div>
  )

  renderFormElement = () => {
    const {firstName, lastName, firstNameError, lastNameError} = this.state
    return (
      <div className="shadow p-5 w-50 mt-5">
        <form onSubmit={this.onSubmitForm}>
          <div className="mb-3">
            <label htmlFor="firstName" className="form-label fw-bold">
              FIRST NAME
            </label>
            <input
              type="text"
              className={`form-control ${firstNameError ? 'is-invalid' : ''}`}
              id="firstName"
              placeholder="First name"
              value={firstName}
              onChange={this.onChangeFirstName}
              onBlur={this.onBlurFirstName}
            />
            {firstNameError && this.renderErrorMsgElement()}
          </div>
          <div className="mb-3">
            <label htmlFor="lastName" className="form-label fw-bold">
              LAST NAME
            </label>
            <input
              type="text"
              className={`form-control ${lastNameError ? 'is-invalid' : ''}`}
              id="lastName"
              placeholder="Last name"
              value={lastName}
              onChange={this.onChangeLastName}
              onBlur={this.onBlurLastName}
            />
            {lastNameError && this.renderErrorMsgElement()}
          </div>
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </form>
      </div>
    )
  }

  render() {
    const {isSubmit} = this.state
    return (
      <div className="form-container m-5 d-flex flex-column justify-content-center align-items-center min-vh-100">
        <h1 className="text-info fw-bold display-1">Registration</h1>
        {isSubmit ? this.renderSuccessElement() : this.renderFormElement()}
      </div>
    )
  }
}

export default RegistrationForm
