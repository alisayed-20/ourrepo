import { useEffect, useState } from "react";

export default function users() {
  const [users, setusers] = useState<User[]>([]);
  const [isloading, setisloading] = useState(true);
  const [error, seterror] = useState(false);
  
  type User = {
  id: number;
  name: string;
  age: number;
};

  

  useEffect(() => {
    fetch("https://fooapi.com/api/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load users");
        }
        return res.json();
      })
      .then((data) => {
        setusers(data.data);
      })
      .catch((err) => {
        setisloading(false);
      })
      .finally(() => setisloading(false));
  }, []);

  return (
    <>
    {!isloading && !error && users.length ===0 && <p>no users</p>}
      {error && <h1>error exist</h1>}
      {isloading && <h1>data is loading</h1>}
      {users.map((user) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.age}</p>
        </div>
      ))}
    </>
  );
}
