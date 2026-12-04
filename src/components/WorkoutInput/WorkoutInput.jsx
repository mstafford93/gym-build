import React, { useState, useEffect } from 'react';
import './WorkoutInput.css';

const WorkoutInput = ({ workoutSchedule, setWorkoutSchedule }) => {
    const [workoutInput, setWorkoutInput] = useState({
        exercise: '',
        reps: '',
        sets: '',
        startWeight: '',
        endWeight: '',
        setWeights: [],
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

        if (workoutInput.startWeight < 0 || workoutInput.endWeight < 0) {
            alert('Weights cannot be negative.');
            return;
        }

        if (workoutInput.startWeight > workoutInput.endWeight && workoutInput.endWeight > 0) {
            alert('Start weight cannot be greater than end weight.');
            return;
        }

        setWorkoutSchedule([...workoutSchedule, workoutInput]);
        setWorkoutInput({
            exercise: '',
            reps: '',
            sets: '',
            startWeight: '',
            endWeight: '',
            setWeights: [],
            date: new Date().toISOString().split('T')[0],
            uniqueId: Date.now() // Generate a new unique ID for the next workout
        });
    };

    useEffect(() => {
       setWorkoutInput((prevData) => ({
            ...prevData,
            setWeights: handleWeightToSets(workoutInput.startWeight, workoutInput.endWeight, workoutInput.sets)
        }));
    }, [workoutInput.startWeight, workoutInput.endWeight, workoutInput.sets]);

    function handleWeightToSets(startWeight, endWeight, sets) {

        const start = Number(startWeight);
        const end = Number(endWeight);
        const totalSets = Number(sets);

        // Guard against invalid set counts before dividing
        if (end <= 0) return [start]; // If end weight is 0 or less, return an array with only the start weight
        if (totalSets <= 0) return [start]; // If total sets is 0 or less, return an array with only the start weight
        if (totalSets === 1) return [start];
        if (totalSets === 2) return [start, end];
        // Math to calculate the weight for each set based on the start and end weights and the number of sets
        const weightIncrement = (end - start) / (totalSets - 1);
        //console.log(`Start: ${start}, End: ${end}, Sets: ${totalSets}, Increment: ${weightIncrement}`);
        // If there are only 2 sets, return the start and end weights as an array
        if (totalSets <= 2) {
            return [start, end];
        }
        // Create an array to hold the weights for each set
        const setWeights = [];
        for (let i = 0; i < totalSets; i++) {
            setWeights.push(Math.round(start + (weightIncrement * i))); // Round to nearest whole number
        }
        return setWeights;
    };

    return (
        <div className='workoutInput'>
            <h1>Add Workout</h1>
            <div className='addWorkout'>
                <input type="date" placeholder='Date' name='date' value={workoutInput.date} onChange={handleChange} />
                <input type="text" name='exercise' placeholder='Exercise' value={workoutInput.exercise} onChange={handleChange} />
                <input type="number" className='number' name='startWeight' placeholder='Start Weight (Kg)' value={workoutInput.startWeight} onChange={handleChange} />
                <input type="number" className='number' name='endWeight' placeholder='End Weight (Kg)' value={workoutInput.endWeight} onChange={handleChange} />
                <input type="number" className='number' name='reps' placeholder='Reps' value={workoutInput.reps} onChange={handleChange} />
                <h2>x</h2>
                <input type="number" className='number' name='sets' placeholder='Sets' value={workoutInput.sets} onChange={handleChange} />
                <button onClick={handleAddWorkout}>Add Workout</button>
            </div>
        </div>
    )
}

export default WorkoutInput
