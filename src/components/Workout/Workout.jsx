import './Workout.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashCan } from '@fortawesome/free-solid-svg-icons';

const Workout = ({ filteredWorkouts, workoutSchedule, setWorkoutSchedule, readOnly }) => {

    const handleDelete = (uniqueId) => {
        const newWorkoutSchedule = workoutSchedule.filter(workout => workout.uniqueId !== uniqueId);
        setWorkoutSchedule(newWorkoutSchedule);
    }

    function GbDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-GB",
            { day: "2-digit", month: "long", year: "numeric" }
        );
    }
    return (
        <div className='workoutCard'>
            <h1>Workout: {GbDate(filteredWorkouts[0]?.date) || 'No Workouts Scheduled'}</h1>
            <table>
                <thead>
                    <tr>
                        <th>Exercise</th>
                        <th>Weight (Kg)</th>
                        <th>Reps</th>
                        <th>Sets</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredWorkouts.map((workout, index) => (
                        <tr key={index}>
                            <td><input type="text" readOnly={readOnly} value={workout.exercise} onChange={(e) => { setWorkoutSchedule(prev => prev.map(w => w.uniqueId === workout.uniqueId ? { ...w, exercise: e.target.value } : w)); }} /></td>
                            <td><input type="number" readOnly={readOnly} value={workout.weight} onChange={(e) => { setWorkoutSchedule(prev => prev.map(w => w.uniqueId === workout.uniqueId ? { ...w, weight: parseInt(e.target.value) || 0 } : w)); }} /></td>
                            <td><input type="number" readOnly={readOnly} value={workout.reps} onChange={(e) => { setWorkoutSchedule(prev => prev.map(w => w.uniqueId === workout.uniqueId ? { ...w, reps: parseInt(e.target.value) || 0 } : w)); }} /></td>
                            <td><input type="number" readOnly={readOnly} value={workout.sets} onChange={(e) => { setWorkoutSchedule(prev => prev.map(w => w.uniqueId === workout.uniqueId ? { ...w, sets: parseInt(e.target.value) || 0 } : w)); }} /></td>
                            <td>
                                <button onClick={() => handleDelete(workout.uniqueId)}><FontAwesomeIcon icon={faTrashCan} /></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Workout;