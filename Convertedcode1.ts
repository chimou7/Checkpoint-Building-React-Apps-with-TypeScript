// Import React for JSX support - React import is still needed in TypeScript
import React from 'react';

/**
 * Define an interface for the component props
 * This ensures type safety when using the Greeting component
 * Interface describes the shape of the props object
 */
interface GreetingProps {
  // 'name' prop is required and must be a string
  name: string;
}

/**
 * Functional Component converted to TypeScript
 * We type the props parameter using GreetingProps interface
 * 
 * Using React.FC (Function Component) is optional but provides:
 * - Type checking for props
 * - Implicit children prop
 * - DisplayName in dev tools
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

// Alternative syntax without React.FC:
// const Greeting = ({ name }: GreetingProps) => {
//   return <div>Hello, {name}!</div>;
// };

export default Greeting;