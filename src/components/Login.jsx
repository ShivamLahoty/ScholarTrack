function Login({ setRole }) {
  const roles = [
    'RESEARCH_GUIDE',
    'RESEARCH_COORDINATOR'
  ];

  return (
    <div style={{ textAlign: 'center' }}>
      <img src="MAHE-Logo.jpg" class="imglogo"></img>
      <h2>Select Role to Login</h2>
      {roles.map(role => (
        <button key={role} onClick={() => setRole(role)} style={{ margin: '10px' }}>
          {role}
        </button>
      ))}
    </div>
  );
}

export default Login;
