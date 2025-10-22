import './App.css';

function App() {
  return (
    <div className="App">
      <h3>welcome to online shopping platform</h3>
      <Order/>
      <h3>End root component</h3>
    </div>
  );
}
function Order(){
  function Product(){
    
    var Name = "phone"
    var price = 25000
    var category = "Electronics"

  return(
        <div className='Product'>
          
          <h3>Product Information</h3>
          item Name : {Name}<br/>
          item price : {price}<br/>
          item category : {category}<br/>
        </div>
      );
  }
  function Customer(){
     var name  = "charan"
    var  email = "charan@gmail.com"
    var city = "hyderabad"
    return(
        <div className='Customer'>
          
          <h3>Buyer Information</h3>
          buyer name : {name}<br/>
          buyer email : {email}<br/>
          buyer city : {city}<br/>
        </div>
      );
  }
  return(
        <div className='Order'>
          
          <h3>Buyer Information</h3>
          <Product/>
          <Customer/>
        </div>
  );  
}

export default App;
