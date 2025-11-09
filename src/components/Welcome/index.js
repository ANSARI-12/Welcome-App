import './index.css'
import {Component} from 'react'

class Welcome extends Component {
  state = {isSubscribe: true}

  onSubscribe = () => {
    this.setState({isSubscribe: false})
  }

  onSubscribed = () => {
    this.setState({isSubscribe: true})
  }

  render() {
    const {isSubscribe} = this.state
    return (
      <div>
        <h1>Welcome</h1>
        <p>Thank you! Happy Learning</p>
        {isSubscribe ? (
          <button type="button" onClick={this.onSubscribe}>
            Subscribe
          </button>
        ) : (
          <button type="button" onClick={this.onSubscribed}>
            Subscribed
          </button>
        )}
      </div>
    )
  }
}
export default Welcome
