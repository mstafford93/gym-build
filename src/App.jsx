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
    localStorage.setItem('workoutSchedule', JSON.stringify(workoutSchedule));
    handleFilterByDate(document.getElementById('filterDate')?.value || new Date().toISOString().split('T')[0]); //updates the filteredWorkouts when the workoutSchedule changes
  }, [workoutSchedule]); //workoutSchedule kept in local storage update when workoutSchedule changes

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
      <div className="buttonContainer">
        <button className="hideBtn" onClick={() => setHideWorkoutInput(!hideWorkoutInput)}>
          {hideWorkoutInput ? 'Hide Add Workout' : 'Add Workout'}
        </button>
        <button className="editBtn" onClick={() => handleReadOnly()}>
          {readOnly ? 'Edit Workout' : 'Save Workout'}
        </button>
      </div>
      {hideWorkoutInput && <WorkoutInput workoutSchedule={workoutSchedule} setWorkoutSchedule={setWorkoutSchedule} />}
      <Workout filteredWorkouts={filteredWorkouts} workoutSchedule={workoutSchedule} setWorkoutSchedule={setWorkoutSchedule} readOnly={readOnly} />
      <Footer />
    </>
  )
}

export default App;
