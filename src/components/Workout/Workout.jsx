import React, { useState } from 'react';
import './Workout.css';

const Workout = ({setWorkoutSchedule, workoutSchedule}) => {

    const [workoutInput, setWorkoutInput] = useState({
        exercise: '',
        reps: '',
        sets: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setWorkoutInput((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleAddWorkout = () => {
      setWorkoutSchedule([...workoutSchedule, workoutInput]);
    };

    return (
        <div className='workoutCard'>
            <h1>Day</h1>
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
