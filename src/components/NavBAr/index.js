const NavBar = ({timer}) => (
  <>
    <img
      className="timericon"
      src="https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png"
      alt="timer"
    />
    <p>{timer} Sec</p>
  </>
)

export default NavBar
