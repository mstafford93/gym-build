import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Workout from './components/Workout/Workout';
import WorkoutInput from './components/WorkoutInput/WorkoutInput';

function App() {

  const [workoutSchedule, setWorkoutSchedule] = useState(JSON.parse(localStorage.getItem('workoutSchedule')) || []);
  const [filteredWorkouts, setFilteredWorkouts] = useState(workoutSchedule);

  useEffect(() => {
    localStorage.setItem('workoutSchedule', JSON.stringify(workoutSchedule));
  },[workoutSchedule]); //workoutSchedule kept in local storage update when workoutSchedule changes

 const handleFilterByDate = (date) => {
    const filteredWorkouts = workoutSchedule.filter(workout => workout.date === date);
    setFilteredWorkouts(filteredWorkouts);
  };

  return (
    <>
      <Header />
      <div className='dateFilter'>
        <label htmlFor='filterDate'>Filter by Date:</label>
        <input type="date" id='filterDate' onChange={(e) => handleFilterByDate(e.target.value)} />
      </div>
      <WorkoutInput workoutSchedule={workoutSchedule} setWorkoutSchedule={setWorkoutSchedule} />
      <Workout filteredWorkouts={filteredWorkouts} />
      <Footer />
    </>
  )
}

export default App;
