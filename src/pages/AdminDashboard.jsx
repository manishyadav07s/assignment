import React from 'react';

export default function AdminDashboard({ users }) {
  const pendingUsers = users.filter(u => !u.checkedIn);
  const checkedInUsers = users.filter(u => u.checkedIn);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Admin Dashboard</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-2">Pending Users</h3>
          <ul className="border rounded p-2">
            {pendingUsers.map(user => (
              <li key={user.id} className="py-1">{user.name}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Checked-In Users</h3>
          <ul className="border rounded p-2">
            {checkedInUsers.map(user => (
              <li key={user.id} className="py-1 text-green-600">{user.name}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
