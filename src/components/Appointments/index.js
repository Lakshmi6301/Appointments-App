// Write your code here
// Write your code here
import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import {format} from 'date-fns'
import AppointmentItem from '../AppointmentItem'
import './index.css'

class Appointments extends Component {
  state = {
    titleInput: '',
    dateInput: '',
    appointmentsList: [],
    isStarredFilterActive: false,
  }

  onChangeTitle = event => {
    this.setState({titleInput: event.target.value})
  }

  onChangeDate = event => {
    this.setState({dateInput: event.target.value})
  }

  onAddAppointment = event => {
    event.preventDefault()
    const {titleInput, dateInput} = this.state

    if (titleInput !== '' && dateInput !== '') {
      const formattedDate = format(new Date(dateInput), 'dd MMMM yyyy, EEEE')

      const newAppointment = {
        id: uuidv4(),
        title: titleInput,
        date: formattedDate,
        isStarred: false,
      }

      this.setState(prevState => ({
        appointmentsList: [...prevState.appointmentsList, newAppointment],
        titleInput: '',
        dateInput: '',
      }))
    }
  }

  toggleStarred = id => {
    this.setState(prevState => ({
      appointmentsList: prevState.appointmentsList.map(appointment => {
        if (appointment.id === id) {
          return {...appointment, isStarred: !appointment.isStarred}
        }
        return appointment
      }),
    }))
  }

  toggleStarredFilter = () => {
    this.setState(prevState => ({
      isStarredFilterActive: !prevState.isStarredFilterActive,
    }))
  }

  getFilteredAppointments = () => {
    const {appointmentsList, isStarredFilterActive} = this.state
    if (isStarredFilterActive) {
      return appointmentsList.filter(appointment => appointment.isStarred)
    }
    return appointmentsList
  }

  render() {
    const {titleInput, dateInput, isStarredFilterActive} = this.state
    const filteredAppointments = this.getFilteredAppointments()

    return (
      <div className="app-container">
        <div className="appointments-container">
          <div className="top-section">
            <form className="form" onSubmit={this.onAddAppointment}>
              <h1 className="heading">Add Appointment</h1>
              <label htmlFor="titleInput">Title</label>
              <input
                id="titleInput"
                type="text"
                value={titleInput}
                onChange={this.onChangeTitle}
              />
              <label htmlFor="dateInput">Date</label>
              <input
                id="dateInput"
                type="date"
                value={dateInput}
                onChange={this.onChangeDate}
              />
              <button type="submit">Add</button>
            </form>
            <img
              src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
              alt="appointments"
              className="appointments-img"
            />
          </div>
          <hr />
          <div className="appointments-header">
            <h1 className="appointments-heading">Appointments</h1>
            <button
              type="button"
              className={isStarredFilterActive ? 'active-filter' : ''}
              onClick={this.toggleStarredFilter}
            >
              Starred
            </button>
          </div>
          <ul className="appointments-list">
            {filteredAppointments.map(appointment => (
              <AppointmentItem
                key={appointment.id}
                appointmentDetails={appointment}
                toggleStarred={this.toggleStarred}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Appointments
