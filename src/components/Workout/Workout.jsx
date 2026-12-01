import React, { useState } from 'react';
import './Workout.css';

const Workout = ({setWorkoutSchedule, workoutSchedule}) => {

    const [workoutInput, setWorkoutInput] = useState({
        exercise: '',
        reps: '',
        sets: '',
        date: new Date().toISOString().split('T')[0] // Set default date to today
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === 'date' && value < new Date().toISOString().split('T')[0]) {
            alert('Please select a valid date.');
            return;
        };

        if ((name === 'reps' || name === 'sets') && value <= 0) {
            alert('Please enter a valid number.');
            return;
        }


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
        
      setWorkoutSchedule([...workoutSchedule, workoutInput]);
    };

    return (
        <div className='workoutCard'>
            <input type="date" placeholder='Date' name='date' value={workoutInput.date} onChange={handleChange} />
            <div className='addWorkout'>
                <input type="text" name='exercise' placeholder='Exercise' value={workoutInput.exercise} onChange={handleChange} />
                <input type="number" name='reps' placeholder='Reps' value={workoutInput.reps} onChange={handleChange}/>
                <h2>x</h2>
                <input type="number" name='sets' placeholder='Sets (Kg)' value={workoutInput.sets} onChange={handleChange}/>
                <button onClick={handleAddWorkout}>Add Workout</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Exercise</th>
                        <th>Reps</th>
                        <th>Sets</th>
                        <th>Edit</th>
                    </tr>
                </thead>
                <tbody>
                    {workoutSchedule.map((workout, index) => (
                        <tr key={index}>
                            <td>{workout.exercise}</td>
                            <td>{workout.reps}</td>
                            <td>{workout.sets}</td>
                            <td>
                                <button>Edit</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Workout;
