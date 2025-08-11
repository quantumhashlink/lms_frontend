// This file is for testing purposes only
// It sets a test JWT token in localStorage

// Set the token in localStorage
localStorage.setItem('authToken', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzg2MTA2MDYxLCJpYXQiOjE3NTQ1NzAwNjEsImp0aSI6IjRmMDEyMTcyZDFhMzQ1ZThiMzFhNGI3MzY1MWFkNDdmIiwidXNlcl9pZCI6MX0.voxu5lVhSwxaSGjfNFO_IjshUmO1z2XCK5HYJeERG-U');

console.log('Test token set in localStorage');

// You can run this in the browser console to set the token:
// require('/src/lib/auth/setTestToken.js')
