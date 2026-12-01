import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Workout from './components/Workout/Workout';
import WorkoutInput from './components/WorkoutInput/WorkoutInput';

function App() {

  const [workoutSchedule, setWorkoutSchedule] = useState(JSON.parse(localStorage.getItem('workoutSchedule')) || []);

  useEffect(() => {
    localStorage.setItem('workoutSchedule', JSON.stringify(workoutSchedule));
  },[workoutSchedule]); //workoutSchedule kept in local storage update when workoutSchedule changes

  return (
    <>
      <Header />
      <WorkoutInput workoutSchedule={workoutSchedule} setWorkoutSchedule={setWorkoutSchedule} />
      <Workout workoutSchedule={workoutSchedule} />
      <Footer />
    </>
  )
}

export default App;
