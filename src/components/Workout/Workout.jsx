import React, { useState } from 'react';
import './Workout.css';

const Workout = ({filteredWorkouts, workoutSchedule, setWorkoutSchedule}) => {

    const handleDelete = (uniqueId) => {
        const newWorkoutSchedule = workoutSchedule.filter(workout => workout.uniqueId !== uniqueId);
        setWorkoutSchedule(newWorkoutSchedule);
    }

    
    return (
        <div className='workoutCard'>
            <h1>Workout: {filteredWorkouts[0]?.date || 'No Workouts Scheduled'}</h1>
            <table>
                <thead>
                    <tr>
                        <th>Exercise</th>
                        <th>Reps</th>
                        <th>Sets</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredWorkouts.map((workout, index) => (
                        <tr key={index}>
                            <td>{workout.exercise}</td>
                            <td>{workout.reps}</td>
                            <td>{workout.sets}</td>
                            <td>
                                <button>Edit</button>
                            </td>
                            <td>
                                <button onClick={() => handleDelete(workout.uniqueId)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Workout;
