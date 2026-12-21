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

    function copyWorkout() {
        const newDate = document.getElementById('newDate').value;

        //checks if a date has been selected, if no date is selected, alerts the user to select a date
        if (!newDate) {
            alert('Please select a date to copy the workout to.');
            return;
        };

        //filters the workouts to copy and changes the date to the new date
        const workoutsToCopy = filteredWorkouts.map(workout => ({
            ...workout,
            date: newDate,
            uniqueId: workout.uniqueId + Math.random() //creates a new uniqueId for the copied workout
        }));

        //adds the copied workouts to the workout schedule
        setWorkoutSchedule(prev => [...prev, ...workoutsToCopy]);

        //disables the copy button to prevent multiple copies of the same workout being made
        document.getElementById('copyButton').disabled = true;
        document.getElementById('copyButton').innerText = 'Copied!';
    }

    function undoDisableCopyButton() {
        //re-enables the copy button when the dialog is closed
        document.getElementById('copyButton').disabled = false;
        document.getElementById('copyButton').innerText = 'Copy';
    }

    return (
        <div className='workoutCard'>
            <div className='workoutHeader'>
                <h1>{filteredWorkouts[0]?.date ? `Workout: ${GbDate(filteredWorkouts[0].date)}` : `No Workouts for: ${GbDate(document.getElementById('filterDate')?.value) || new Date().toLocaleDateString("en-GB")}`}</h1>
                { filteredWorkouts.length > 0 && (
                    <button command="show-modal" commandfor="pickDate">Copy Workout</button>
                )}
            </div>

            <dialog id="pickDate">
                <p>Copy workout to:</p>
                <input type="date" id="newDate" />
                <button onClick={copyWorkout} id="copyButton">Copy</button>
                <button commandfor="pickDate" command="close" onClick={undoDisableCopyButton}>Close</button>
            </dialog>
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
                            <td className='longerInputs'><input type="text" readOnly={readOnly} value={workout.exercise} onChange={(e) => { setWorkoutSchedule(prev => prev.map(w => w.uniqueId === workout.uniqueId ? { ...w, exercise: e.target.value } : w)); }} /></td>
                            <td className='longerInputs'><input type="text" readOnly={readOnly} value={workout.setWeights} onChange={(e) => { setWorkoutSchedule(prev => prev.map(w => w.uniqueId === workout.uniqueId ? { ...w, setWeights: e.target.value} : w)); }} /></td>
                            <td><input type="number" readOnly={readOnly} value={workout.reps} onChange={(e) => { setWorkoutSchedule(prev => prev.map(w => w.uniqueId === workout.uniqueId ? { ...w, reps: parseInt(e.target.value) || 0 } : w)); }} /></td>
                            <td><input type="number" readOnly={readOnly} value={workout.sets} onChange={(e) => { setWorkoutSchedule(prev => prev.map(w => w.uniqueId === workout.uniqueId ? { ...w, sets: parseInt(e.target.value) || 0 } : w)); }} /></td>
                            <td className='deleteButton'>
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