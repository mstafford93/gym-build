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
  const [readOnly, setReadOnly] = useState(true);

  useEffect(() => {
    handleFilterByDate(new Date().toISOString().split('T')[0]); //sets the filteredWorkouts to the current date on page load
  }, []); //empty dependency array so it only runs on page load
 
  useEffect(() => {
    localStorage.setItem('workoutSchedule', JSON.stringify(workoutSchedule));
  },[workoutSchedule]); //workoutSchedule kept in local storage update when workoutSchedule changes

  useEffect(() => {
    setFilteredWorkouts(workoutSchedule);
  }, [workoutSchedule]); //updates component when workoutSchedule changes

 const handleFilterByDate = useCallback((date) => {
    const filterWorkouts = workoutSchedule.filter(workout => workout.date === date);
    setFilteredWorkouts(filterWorkouts);
  }, [workoutSchedule]); //re-run the function when workoutSchedule changes

  const handleReadOnly = () => {
        setReadOnly(prev => !prev);
    }

  return (
    <>
      <Header handleFilterByDate={handleFilterByDate} />
      <button className="hideBtn" onClick = {() => setHideWorkoutInput(!hideWorkoutInput)}>
        {hideWorkoutInput ? 'Hide Input' : 'Add Workout'}
      </button>
      <button className="editBtn" onClick = {() => handleReadOnly()}>
        {readOnly ? 'Edit Workout' : 'Save Workout'}
      </button>
      {hideWorkoutInput && <WorkoutInput workoutSchedule={workoutSchedule} setWorkoutSchedule={setWorkoutSchedule} />}
      <Workout filteredWorkouts={filteredWorkouts} workoutSchedule={workoutSchedule} setWorkoutSchedule={setWorkoutSchedule} readOnly={readOnly} handleFilterByDate={handleFilterByDate} />
      <Footer />
    </>
  )
}

export default App;
