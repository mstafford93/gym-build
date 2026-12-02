import { useState, useEffect, useCallback } from 'react';
import './App.css';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Workout from './components/Workout/Workout';
import WorkoutInput from './components/WorkoutInput/WorkoutInput';

function App() {

  const [workoutSchedule, setWorkoutSchedule] = useState(JSON.parse(localStorage.getItem('workoutSchedule')) || []);
  const [filteredWorkouts, setFilteredWorkouts] = useState(workoutSchedule);
  const [hideWorkoutInput, setHideWorkoutInput] = useState(false);

  useEffect(() => {
    localStorage.setItem('workoutSchedule', JSON.stringify(workoutSchedule));
    handleFilterByDate(new Date().toISOString().split('T')[0]); // Filter workouts for the current date on initial load and refresh
  },[workoutSchedule]); //workoutSchedule kept in local storage update when workoutSchedule changes

 const handleFilterByDate = useCallback((date) => {
    const filterWorkouts = workoutSchedule.filter(workout => workout.date === date);
    setFilteredWorkouts(filterWorkouts);
  }, [workoutSchedule]); //re-run the function when workoutSchedule changes

  return (
    <>
      <Header handleFilterByDate={handleFilterByDate} />
      <button className="hideBtn" onClick = {() => setHideWorkoutInput(!hideWorkoutInput)}>
        {hideWorkoutInput ? 'Hide Input' : 'Add Workout'}
      </button>
      {hideWorkoutInput && <WorkoutInput workoutSchedule={workoutSchedule} setWorkoutSchedule={setWorkoutSchedule} />}
      <Workout filteredWorkouts={filteredWorkouts} workoutSchedule={workoutSchedule} setWorkoutSchedule={setWorkoutSchedule} />
      <Footer />
    </>
  )
}

export default App;
