import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Workout from './components/Workout/Workout';

function App() {

  const [workoutSchedule, setWorkoutSchedule] = useState(localStorage.getItem('workoutSchedule') || []);

  useEffect(() => {
    localStorage.setItem('workSchedule', JSON.stringify(workoutSchedule));
  },[workoutSchedule]); //workoutSchedule kept in local storage update when workoutSchedule changes

  return (
    <>
      <Header />
      <Workout />
      <Footer />
    </>
  )
}

export default App;
