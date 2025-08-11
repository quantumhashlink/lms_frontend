"use client";

import { useEffect } from 'react';

export default function TestAuth() {
  useEffect(() => {
    // Set the token in localStorage when this component mounts
    localStorage.setItem('authToken', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzg2MTA2MDYxLCJpYXQiOjE3NTQ1NzAwNjEsImp0aSI6IjRmMDEyMTcyZDFhMzQ1ZThiMzFhNGI3MzY1MWFkNDdmIiwidXNlcl9pZCI6MX0.voxu5lVhSwxaSGjfNFO_IjshUmO1z2XCK5HYJeERG-U');
    console.log('Test token set in localStorage by TestAuth component');
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Test Authentication</h1>
      <p>The authentication token has been set in localStorage.</p>
      <p>You can now navigate to the <a href="/admin/users" className="text-blue-500 underline">Users page</a>.</p>
    </div>
  );
}
