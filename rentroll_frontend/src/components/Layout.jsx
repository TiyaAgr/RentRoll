import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'

function Layout() {
  const location = useLocation();

  const hideNavbar = location.pathname === '/' || location.pathname === '/register';

  return (
    <div>
      {!hideNavbar && <Navbar />}
      <Outlet /> 
    </div>
  )
}

export default Layout