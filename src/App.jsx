import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [friends, setFriends] = useState([
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' }
  ])


    const [formData, setFormData] = useState({
    name: "",

  });



  const handleChange = (event) => {
    const { name, value, type } = event.target;

    if (type === "checkbox") {
      setFormData({ ...formData, [name]: event.target.checked });
    } else {
      setFormData({ ...formData, [event.target.name]: event.target.value });
    }
    console.log(formData);
  };






    const handleSubmit = (event) => {
    event.preventDefault();

    console.log(formData);

    setFriends([
      ...friends,
      {
        id: Math.max(...friends.map((o) => o.id + 1)),
        name: formData.name
    
      },
    ]);
    
    setFormData({
      name: "",

    });
  };

  return (
    <>
        <h2 className="mb-4">Friends</h2>
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="name" className="form-label">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
         </div>

          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </form>

      <hr />


     <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Name</th>
              </tr>
            </thead>
            <tbody>
              {friends.map((v) => (
                <tr key={v.id}>
                  <td>{v.name}</td>              
                </tr>
              ))}
            </tbody>
          </table>
          </div>
    </>
  )
}

export default App
