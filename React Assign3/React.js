import React from 'react';
import ReactDOM from 'react-dom';

// Using React.createElement
const headerWithCreateElement = React.createElement(
  'div',
  { className: 'title' },
  React.createElement('h1', null, 'This is h1 tag'),
  React.createElement('h2', null, 'This is h2 tag'),
  React.createElement('h3', null, 'This is h3 tag')
);

// Using JSX
const headerWithJSX = (
  <div className="title">
    <h1>This is h1 tag</h1>
    <h2>This is h2 tag</h2>
    <h3>This is h3 tag</h3>
  </div>
);

// Functional Component
const TitleComponent = () => {
  return (
    <div className="title">
      <h1>This is h1 tag</h1>
      <h2>This is h2 tag</h2>
      <h3>This is h3 tag</h3>
    </div>
  );
};

// Component with attributes
const TitleComponentWithProps = ({ title, subtitle, description }) => {
  return (
    <div className="title">
      <h1>{title}</h1>
      <h2>{subtitle}</h2>
      <h3>{description}</h3>
    </div>
  );
};

