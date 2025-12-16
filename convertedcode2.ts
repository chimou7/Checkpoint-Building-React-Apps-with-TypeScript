import React, { Component } from 'react';

/**
 * Interface for the component's state
 * Defines the structure and types of the state object
 */
interface CounterState {
  count: number;  // 'count' must be a number
}

/**
 * Interface for the component's props
 * This component doesn't receive props currently, but defining it
 * helps with future extensibility
 */
interface CounterProps {
  // You could add props here in the future
  // Example: initialCount?: number; // Optional prop
}

/**
 * Class Component converted to TypeScript
 * 
 * Component<PropsType, StateType>:
 * - First generic (CounterProps): Type for props
 * - Second generic (CounterState): Type for state
 * 
 * This provides type safety for:
 * - this.props
 * - this.state
 * - this.setState()
 */
class Counter extends Component<CounterProps, CounterState> {
  
  /**
   * Initialize state with proper typing
   * TypeScript infers the type from CounterState interface
   */
  state: CounterState = {
    count: 0
  };

  /**
   * Arrow function for event handler
   * Typed as a method that returns void (no return value)
   * Using arrow function automatically binds 'this' to class instance
   */
  increment = (): void => {
    // setState is now type-safe
    // TypeScript knows this.state.count is a number
    this.setState({ 
      count: this.state.count + 1 
    });
  };

  /**
   * Render method - implicitly returns JSX
   * No return type annotation needed as TypeScript infers it
   */
  render() {
    return (
      <div>
        {/* TypeScript knows this.state.count is a number */}
        <p>Count: {this.state.count}</p>
        
        {/* onClick expects a function - increment is properly typed */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;