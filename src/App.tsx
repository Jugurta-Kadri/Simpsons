import Avatar from './Avatar';
import './App.css';

const homer = {
image: 'https://www.stickees.com/files/cartoon/the-simpsons/2249-homer-simpson-the-incredible-homer.png',
firstname:'Homer',
lastname:'Simpson',
};

const bart = {
image: 'https://www.stickees.com/files/cartoon/the-simpsons/2241-bart-simpson-scare.png',
firstname:'Bart',
lastname:'Simpson',
};


function App() {
  return (
<>

<Avatar
  image={homer.image}
  firstname={homer.firstname}
  lastname={homer.lastname}

/>


<Avatar
  image={bart.image}
  firstname={bart.firstname}
  lastname={bart.lastname}
/>
</>
  );
}

export default App;
