import React from 'react';

import HelloWorld from './components/HelloWorld';
import Counter from './components/Counter';
import ClickHandler from './components/ClickHandler';
import FetchUsers from './components/FetchUsers';
import Loader from './components/Loader';
import TodoList from './components/TodoList';
import SimpleForm from './components/SimpleForm';
import { ThemeProvider, useTheme } from './context/ThemeContext';

const DemoThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <div
      style={{
        padding: 8,
        border: '1px solid #ddd',
        borderRadius: 8,
        marginTop: 8,
      }}
    >
      <p>
        Theme: <strong>{theme}</strong>
      </p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
};

const App: React.FC = () => {
  const todos = [
    { id: 1, title: 'Prep data model' },
    { id: 2, title: 'Write unit tests' },
    { id: 3, title: 'Ship MVP' },
  ];

  return (
    <ThemeProvider>
      <div
        style={{
          fontFamily: 'ui-sans-serif, system-ui, Arial',
          padding: 16,
          lineHeight: 1.5,
        }}
      >
        <HelloWorld />
        <Counter initialCount={1} />
        <ClickHandler />
        <Loader isLoading={false} />
        <TodoList todos={todos} />
        <SimpleForm />
        <DemoThemeToggle />
        <div style={{ marginTop: 16 }}>
          <h2>Fetch Users (demo)</h2>
          <p>
            Uses JSONPlaceholder; replace with your own endpoint in interviews.
          </p>
          <FetchUsers />
        </div>
      </div>
    </ThemeProvider>
  );
};

export default App;
