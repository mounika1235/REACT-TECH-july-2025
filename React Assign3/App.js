import React from 'react';
import Header from './Header';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Using the self-closing syntax */}
      <Header />
      
      {/* Using the TitleComponent with props */}
      <TitleComponentWithProps 
        title="Welcome to Our App"
        subtitle="Built with React"
        description="This is a sample application"
      />
      
      {/* Using the basic TitleComponent */}
      <TitleComponent />
    </div>
  );
}

export default App;