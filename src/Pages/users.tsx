import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  age: number;
};

export default function Users() {
  const [users, setusers] = useState<User[]>([]);
  const [isloading, setisloading] = useState(true);
  const [error, seterror] = useState(false);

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
      .catch(() => {
        seterror(true);
      })
      .finally(() => setisloading(false));
  }, []);

  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-10">
      {isloading && (
        <p className="text-center text-gray-600">Data is loading...</p>
      )}

      {error && (
        <p className="text-center font-bold text-red-600">
          Something went wrong, please try again.
        </p>
      )}

      {!isloading && !error && users.length === 0 && (
        <p className="text-center text-gray-600">No users</p>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="rounded-xl border border-gray-300 bg-white p-6 shadow-md transition hover:shadow-lg"
          >
            <h2 className="mb-2 text-lg font-bold text-gray-800">
              {user.name}
            </h2>
            <p className="text-sm text-gray-600">Age: {user.age}</p>
          </div>
        ))}
      </div>
    </div>
  );
}