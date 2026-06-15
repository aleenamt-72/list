import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import List from './component/List.jsx'

function App() {
  return (
    <div className="p-2 flex flex-col items-center">
      <h1 className="text-xl font-semibold">
        Nearest Places
      </h1>

      <List />
    </div>
  );
}

export default App;