import './index.css'

const DenominationItem = props => {
  const {denomination, onWithdraw} = props
  const {value} = denomination
  const onCashWithdrawal = () => onWithdraw(value)

  return (
    <li className="list-container">
      <button onClick={onCashWithdrawal} className="button" type="button">
        {value}
      </button>
    </li>
  )
}

export default DenominationItem
