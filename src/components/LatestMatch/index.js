import './index.css'

const LatestMatch = ({details}) => {
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = details

  return (
    <div className="latest-match-container">
      <div className="match-info">
        <p>{competingTeam}</p>
        <p>{date}</p>
        <p>{venue}</p>
        <p>{result}</p>
        <p>{umpires}</p>
      </div>
      <div className="logo-container">
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="competing-logo"
        />
      </div>
      <div className="extra-info">
        <p>First Innings: {firstInnings}</p>
        <p>Second Innings: {secondInnings}</p>
        <p>Man of the Match: {manOfTheMatch}</p>
      </div>
    </div>
  )
}

export default LatestMatch
