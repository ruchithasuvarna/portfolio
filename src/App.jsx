import Headers from './components/Headers';
import Profile from './components/Profile';
import AboutMe from './components/AboutMe';
import Hobbies from './components/Hobbies';
import Connect from './components/Connect';
import Skillset from './components/Skillset';

function App() {
  return (
    <>
      <div className='bg-amber-50 dark:bg-[#201f1f]'>
        <Headers />
        <Profile />
        <AboutMe />
        <Skillset />
        <Hobbies />
        <Connect />
      </div>
    </>
  )
};

export default App;
