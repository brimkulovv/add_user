import { useState } from 'react';
import UserList from './components/UserList';
import AddUser from './components/AddUser';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);

  const addUserHandler = (userInfo) => {
    setUsers((prevUsers) => [userInfo, ...prevUsers]);
  };

  const deleteUserHandler = (id) => {
    setUsers((prevUsers) => prevUsers.filter(user => user.id !== id));
  };

  return (
    <div className="App">
      <AddUser onAddUser={addUserHandler} />
      <UserList users={users} onDeleteUser={deleteUserHandler} />
    </div>
  );
}

export default App;