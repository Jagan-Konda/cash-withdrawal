import './index.css'
import {Component} from 'react'
import DenominationItem from '../DenominationItem'

class CashWithdrawl extends Component {
  state = {balance: 2000}

  onWithdraw = value => {
    this.setState(prevState => ({balance: prevState.balance - value}))
  }

  render() {
    const {denominationsList} = this.props
    const {balance} = this.state

    return (
      <div className="bg-container">
        <div className="card">
          <div className="name-container">
            <p className="profile">S</p>
            <p className="name">Sarah Williams</p>
          </div>
          <div className="balance-container">
            <p className="description">Your Balance</p>
            <div className="rupees-container">
              <p className="rupees">{balance}</p>
              <p className="rupees-description">In Rupees</p>
            </div>
          </div>

          <div className="withdraw-container">
            <p className="withdraw-heading">Withdraw</p>
            <p className="description">CHOOSE SUM (IN RUPEES)</p>
            <ul className="lists-container">
              {denominationsList.map(eachDenomination => (
                <DenominationItem
                  onWithdraw={this.onWithdraw}
                  denomination={eachDenomination}
                  key={eachDenomination.id}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default CashWithdrawl
