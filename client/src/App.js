import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
const API="http://localhost:4000";

function App() {
const[people,setPeople]=useState([]);
const[form,setForm]=useState({name:"",age:"",department:"",email:"",number:""});
const[editId,setEditId]=useState(null);
const[editForm,setEditForm]=useState({name:"",age:"",department:"",email:"",number:""});

//read user
async function load() {
  const res = await axios.get(`${API}/`);
  setPeople(res.data);  
}
useEffect(()=>{load();},[])

//create user
async function addPerson(e)
{
e.preventDefault();
if(!form.name||!form.age||!form.department||!form.email||!form.number) return ("Enter all details");

const res = await axios.post(`${API}/`, {
  name:form.name,
  age:Number(form.age),
  department:form.department,
  email:form.email,
  number:Number(form.number)
});

setPeople([...people,res.data]);
setForm({name:"",age:"",department:"",email:"",number:""});
}


//Start EDIT (Switch to edit mode)
function startEditId(p){
  //store the id of the person we're editing
  setEditId(p._id);
  //Fill the edit form with this persons current data
  setEditForm({
    name: p.name,
    age: String(p.age),
    department: p.department,
    email: p.email,
    number: String(p.number)
  });
}

//SAVE EDIT(update person)

async function saveEdit(id){
  //send PUT request with updated name+age
  const res=await axios.put(`${API}/${id}`,{
    name:editForm.name,
    age:Number(editForm.age),
    department:editForm.department,
    email:editForm.email,
    number:Number(editForm.number)
  });

  //Replace old person with updated one in our list
  setPeople(people.map(p=>(p._id === id ? res.data:p)));

  //exit edit mode
  setEditId(null);
}

//Cancel EDIT
function cancelEdit(){
  setEditId(null);//exit edit mode without saving
}


//DELETE (Remove a person)
async function remove(id){
  await axios.delete(`${API}/${id}`);//ask backend to delete this id
  //Remove this person from our list on screen
  setPeople(people.filter(p=>p._id!==id));
}

//Render(what user sees)
  return (
    <div className='container mt-5'>
      {/* Row for ADD users*/}
      <div className='row justify-content-center'>
        <div className='col-md-6'>
         
        <h2>BIT - ADD STUDENTS </h2>
        <hr/>
        
         <form onSubmit={addPerson}>
          <input type='text' className='form-control mb-3' placeholder='Enter Name' value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}  required/>
          <input type='number' className='form-control mb-3' placeholder='Enter Age' value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} required/>
          <input type='text' className='form-control mb-3' placeholder='Enter Department'value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}required/>
          <input type='text' className='form-control mb-3'placeholder='Enter Mail ID' value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}required />
          <input type='number' className='form-control mb-3' placeholder='Enter Mobile Number'value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} required/>
          <button className='btn btn-primary w-100'>Create</button>
         </form>
         </div>
         </div>
         {/* ADD USER LIST*/}
         <div className='row mt-5'>
          <div className='col'>
            <h3 className='mb-3'>students List</h3>
            {people.length===0 ?(
              <p>No students Found</p>
            ):(
    <table className='table table-bordered table striped'>
      <thead className='table-dark'>
        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Department</th>
          <th>Email</th>
          <th>Phone Number</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {people.map(p=>(
          <tr key={p._id}>
            {editId === p._id ?(
              <>
              <td>
                <input type='text' className='form-control'
                value={editForm.name}
                onChange={e=>setEditForm({...editForm,name:e.target.value})}/>
              </td>
              <td>
                <input type='number' className='form-control'
                value={editForm.age}
                onChange={e => setEditForm({ ...editForm, age: e.target.value })} />
                </td>
                <td>
                  <input type='text' className='form-control'
                  value={editForm.department}
                  onChange={e => setEditForm({ ...editForm, department: e.target.value })} />
                </td>
              <td>
                <input type='text' className='form-control'
                value={editForm.email}
                onChange={e => setEditForm({ ...editForm, email: e.target.value })} />
              </td>
              <td>
                <input type='number' className='form-control'
                value={editForm.number}
                onChange={e => setEditForm({ ...editForm, number: e.target.value })} />
              </td>
               <td>
                <button className='btn btn-success me-2' onClick={() => saveEdit(p._id)}>Save</button>
                <button className='btn btn-warning' onClick={cancelEdit}>Cancel</button>
              </td>
              </>
            ):(
            <>
            <td>{p.name}</td>
             <td>{p.age}</td>
              <td>{p.department}</td>
              <td>{p.email}</td>
              <td>{p.number}</td>

              <td>
                <button className='btn btn-warning' onClick={() => startEditId(p)}>Edit</button>

                <button className='btn btn-danger' onClick={() => remove(p._id)}>Delete</button>

              </td>
            </>
            )}
              </tr>
        ))}
      </tbody>
    </table>
)}
 </div>
      </div>
    </div>
  );
}
export default App;