import React, { Component } from "react";

class CounterClass extends React.Component {
  constructor() {
    super();
    this.state = {
      count: 0
    };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };
  decrement = () => {
    this.setState({ count: this.state.count - 1 });
  };

  render() {
    return (
      <div>
        <h3>Class Counter</h3>
        <p>NO of Projects: {this.state.count}</p>
        <button onClick={this.increment}>
          Increase
        </button>
        <button onClick={this.decrement}>
          Decrease
        </button>
      </div>
    );
  }
}

export default CounterClass;