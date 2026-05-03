import React, { useState, useEffect } from 'react';

const Content = () => {
  const [name, setName] = useState('Dave');
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState([]);

  const handlename = () => {
    const names = ['Dave', 'John', 'Smith', 'Doe'];
    const idx = Math.floor(Math.random() * names.length);
    return names[idx];
  };

  const handlename2 = () => {
    setName('John');
  };

  const handleCount = () => {
    setCount(prev => prev + 1);
  };

  const handleClick = (e) => {
    alert('You clicked me!');
    console.log(e);
  };

  useEffect(() => {
    const fetchUsers = async ( ) => {
      try {
        const res = await fetch("http://localhost:3500/api/users"); //const res = await axios.get("http://localhost:3500/api/users") 
        const data = await res.json( ); //console.log(res.json( ));
        //setUsers(data.name);
        console.log(data)
      } catch (error) {
        console.log(error);
      }
    };
    fetchUsers( );
  }, []);

  const apiRequest = async( ) => { 
    try {
      const res = await fetch("http://localhost:3500/api/users");
      if (!res.ok) throw Error('Did not receive expected data');
      const data = await res.json( );
      setUsers(data); 
    } catch (error) { 
      console.log(error);
    }
  };

  const userList = users.map(user => (
    <li key={user.id}>name: {user.name}</li>
  ));

  return (
    <>
      <div onClick={handleClick}>Hallo {handlename()}</div>

      <div onClick={handleCount}>Count: {count}</div>

      <button onClick={handlename2}>{name}</button>

      <br />
      <hr />

      <p>{JSON.stringify(users)}</p>
      <ul>{userList}</ul>
      <p>html 123</p>
    </>
  );
};

export default Content;