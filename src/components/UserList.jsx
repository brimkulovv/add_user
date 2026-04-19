import { useState } from 'react';
import classes from './UserList.module.css';
import Button from './UI/Button';
import ErrorModal from './UI/ErrorModal';

const UserList = (props) => {
  const [selectedUser, setSelectedUser] = useState(null);

  const deleteClickHandler = (user) => {
    setSelectedUser(user);
  };

  const confirmDelete = () => {
    props.onDeleteUser(selectedUser.id);
    setSelectedUser(null);
  };

  const cancelDelete = () => {
    setSelectedUser(null);
  };

  return (
    <div className={classes.users}>
      <ul>
        {props.users.map((user) => (
          <li key={user.id} className={classes.item}>
            <span>
              {user.name} ({user.age} years)
            </span>
            <Button onClick={() => deleteClickHandler(user)}>Delete</Button>
          </li>
        ))}
      </ul>

      {selectedUser && (
        <ErrorModal
          title="Удаление пользователя"
          message={`Вы действительно хотите удалить ${selectedUser.name}?`}
          onConfirm={confirmDelete}
          onClose={cancelDelete}
        />
      )}
    </div>
  );
};

export default UserList;