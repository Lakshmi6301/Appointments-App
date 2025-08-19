// Write your code here
// Write your code here
import './index.css'

const AppointmentItem = props => {
  const {appointmentDetails, toggleStarred} = props
  const {id, title, date, isStarred} = appointmentDetails

  const starImgUrl = isStarred
    ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'

  const onClickStar = () => {
    toggleStarred(id)
  }

  return (
    <li className="appointment-item">
      <div className="appointment-header">
        <p className="appointment-title">{title}</p>
        <button
          type="button"
          onClick={onClickStar}
          data-testid="star"
          className="star-btn"
        >
          <img src={starImgUrl} alt="star" className="star-img" />
        </button>
      </div>
      <p className="appointment-date">Date: {date}</p>
    </li>
  )
}

export default AppointmentItem
