import { useState } from 'react';
import classes from './AddUser.module.css';
import Button from './UI/Button';
import Card from './UI/Card';
import ErrorModal from './UI/ErrorModal';

const AddUser = (props) => {
  const [userName, setUserName] = useState('');
  const [userAge, setUserAge] = useState('');
  const [error, setError] = useState(null);

  const submitHandler = (e) => {
    e.preventDefault();

    if (userName.trim() === '' || userAge.trim() === '') {
      setError({
        title: 'Empty input',
        message: 'Please enter a valid name and age.'
      });
      return;
    }

    if (+userAge < 5) {
      setError({
        title: 'Invalid age',
        message: 'Age must be greater than 5.'
      });
      return;
    }

    props.onAddUser({
      id: Math.random().toString(), // ✅ добавили id
      name: userName,
      age: userAge
    });

    setUserName('');
    setUserAge('');
  };

  const closeModal = () => {
    setError(null);
  };

  return (
    <>
      {error && (
        <ErrorModal
          title={error.title}
          message={error.message}
          onClose={closeModal}
        />
      )}

      <Card className={classes.input}>
        <form onSubmit={submitHandler}>
          <label htmlFor="name">Username</label>
          <input
            id="name"
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />

          <label htmlFor="age">Age</label>
          <input
            id="age"
            type="number"
            value={userAge}
            onChange={(e) => setUserAge(e.target.value)}
          />

          <Button type="submit">Add User</Button>
        </form>
      </Card>
    </>
  );
};

export default AddUser;