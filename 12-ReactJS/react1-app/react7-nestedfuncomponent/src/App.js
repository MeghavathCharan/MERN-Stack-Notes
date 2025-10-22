import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <h3>welcome root component</h3>
      <MyData/>
      <h3>End root component</h3>
    </div>
  );
}
function MyData(){
    function MyFunction() {
      var firstName = "charan"
      var lastName = "meghawath"
      var age = 21
      return(
        <div className='MyFunction'>
          <h3>this is my function nested component</h3>
          <h3>Person Information</h3>
          FirstName : {firstName}<br/>
          LastName : {lastName}<br/>
        </div>
      );

    }
    return(
      <div className='MyData'>
        <h3>MyData component</h3>
        <MyFunction/>
      </div>
    );

}

export default App;
