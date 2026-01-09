import { Navigate } from 'react-router-dom';

function PrivateRoute({ children }) {
  const auth = localStorage.getItem('user');

  if (!auth) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default PrivateRoute;
