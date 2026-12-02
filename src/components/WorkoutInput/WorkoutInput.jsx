import React, { useState } from 'react';
import './WorkoutInput.css';

const WorkoutInput = ({ workoutSchedule, setWorkoutSchedule }) => {
    const [workoutInput, setWorkoutInput] = useState({
            exercise: '',
            reps: '',
            sets: '',
            weight: '',
            date: new Date().toISOString().split('T')[0], // Set default date to today
            uniqueId: Date.now() // Generate a unique ID based on the current timestamp
        });
    
        const handleChange = (e) => {
            const { name, value } = e.target;
        
            setWorkoutInput((prevData) => ({
                ...prevData,
                [name]: value
            }));
        };
    
        const handleAddWorkout = () => {
            if (!workoutInput.exercise || !workoutInput.reps || !workoutInput.sets) {
                alert('Please fill in all fields.');
                return;
            }

            if (workoutInput.reps <= 0 || workoutInput.sets <= 0) {
                alert('Reps and Sets must be greater than 0.');
                return;
            }

            if (workoutInput.date < new Date().toISOString().split('T')[0]) {
                alert('Please select a valid date.');
                return;
            }
            
          setWorkoutSchedule([...workoutSchedule, workoutInput]);
            setWorkoutInput({
                exercise: '',
                reps: '',
                sets: '',
                weight: '',
                date: new Date().toISOString().split('T')[0],
                uniqueId: Date.now() // Generate a new unique ID for the next workout
            });
        };

  return (
    <div className='workoutInput'>
        <h1>Add Workout</h1>
            <div className='addWorkout'>
                <input type="date" placeholder='Date' name='date' value={workoutInput.date} onChange={handleChange} />
                <input type="text" name='exercise' placeholder='Exercise' value={workoutInput.exercise} onChange={handleChange} />
                <input type="number" name='weight' placeholder='Weight (Kg)' value={workoutInput.weight} onChange={handleChange}/>
                <input type="number" name='reps' placeholder='Reps' value={workoutInput.reps} onChange={handleChange}/>
                <h2>x</h2>
                <input type="number" name='sets' placeholder='Sets' value={workoutInput.sets} onChange={handleChange}/>
                <button onClick={handleAddWorkout}>Add Workout</button>
            </div>
    </div>
  )
}

export default WorkoutInput
