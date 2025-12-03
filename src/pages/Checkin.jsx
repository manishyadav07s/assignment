import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast,ToastContainer } from 'react-toastify';

export default function CheckInPage({ users, onCheckIn, onUndoCheckIn }) {
  const [search, setSearch] = useState('');

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className='space-y-8 bg-gray-300 rounded-2xl'>
        <div>
      <h2 className="text-xl font-bold py-6 text-center ">Check-In Page</h2>
      </div>
      <div className='mx-'>
      <input type="text" placeholder="Search by name..." className="border p-2  rounded m-10 transition" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <ul className="space-y-4 m-10"> 
        {filteredUsers.map(user => (
          <Link key={user.id}  className="bg-white shadow-md rounded-xl p-4 border border-gray-200 flex  justify-between">
            <span>{user.name}</span>
            {user.checkedIn ? (
              <div className="flex gap-2 items-center">
                <span className="text-green-600">Checked In</span>
                <button className=" text-sm bg-red-500 text-white p-2 rounded-md" onClick={() => {onUndoCheckIn(user.id);
                toast.info(`Undo check-in for ${user.name}`);
                  }}
                >
                  Undo
                </button>
              </div>
            ) : (
              <button className="bg-blue-500 text-white px-3 py-1 rounded" onClick={() => {
                  onCheckIn(user.id);
                  toast.success(`${user.name} checked in!`);
                }}
              >
                Check In
              </button>
            )}
          </Link>
        ))}
      </ul>
    </div>
  );
}
