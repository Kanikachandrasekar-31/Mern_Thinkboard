import { useState } from 'react';
import NavBar from '../components/NavBar'
import RateLimiterui from '../components/RateLimiterui';
const HomePage = () => {
  const [isRatelimited, setRatelimited]=useState(false);
  return (
    <div classname = "mid-h-screen">
      <NavBar/>
      {isRatelimited&&<Ratelimiterui/>}
    </div>
  )
}

export default HomePage
