import React, { useEffect, useState } from 'react'
import "./ManageDepartment.css"
const ManageDepartment = () => {
   let [department, setDepartment]=useState([]);
   let [formdata,setFormData]=useState({"departmentID":'',"departmentName":''});
   const [isEditMode, setIsEditMode] = useState(false); 
      const token = btoa('user:12345');

   useEffect(()=>{
    fetch('http://localhost:8080/department', {
        method:'GET',
      headers: {
        'Authorization': `Basic ${token}`,
      }
    }).then((res)=>res.json())
    .then((data)=>{setDepartment(data)})
    .catch((error)=>console.log(error))
   },[])
  let handleChange=(e)=>{
     const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
   };
  const handleSubmit = () => {
  const method = isEditMode ? 'PUT' : 'POST';
  fetch('http://localhost:8080/department', {
    method: method,
    headers: {
      'Authorization': `Basic ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formdata)
  })
    .then((res) => res.json())
    .then((data) => { if (isEditMode) {
          // Update the list
          setDepartment((prev) =>
            prev.map((d) => (d.departmentID === data.departmentID ? data : d))
          );
        } else {
      setDepartment(prev => [...prev, data]); 
        }// Add new department to list
      setFormData({ departmentID: '', departmentName: '' }); // Clear form
      setIsEditMode(false);
    })
    .catch((error) => {
      console.error("Error submitting department:", error);
    });
};
let handleUpdate=(dept)=>{
    setFormData(dept);
    setIsEditMode(true);
};
let handleDelete=(id)=>{
  if(window.confirm("Are you sure want to delete?")){
     const username = 'user';
    const password = '12345';
    const token = btoa(`${username}:${password}`);
     fetch(`http://localhost:8080/department/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Basic ${token}`,
      }
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        return res.text();
      })
      .then((data) => {
         setDepartment(prev => prev.filter(emp => emp.departmentID !== id));
    
      })
      .catch((error) => {
        console.error('Fetch error:', error);
      });}
      else{
        navigate('/managedepartment')
      }
   }

  return (
    <>
    <h2 id='headed'>{isEditMode ? 'Edit Department' : 'Add Department'}</h2>
      <form className='departmentadd' onSubmit={handleSubmit}>
        <label>
          Department ID:
          <input
            type="number"
            name="departmentID"
            value={formdata.departmentID}
            onChange={handleChange}
            required
            disabled={isEditMode} // prevent changing ID during edit
          />
        </label>
        <br />
        <label>
          Department Name:
          <input
            type="text"
            name="departmentName"
            value={formdata.departmentName}
            onChange={handleChange}
            required
          />
        </label>
        <br />
        <button type="submit">{isEditMode ? 'Update' : 'Add'} Department</button>
        {isEditMode && (
          <button
            type="button" className='secondbtn'
            onClick={() => {
              setFormData({ departmentID: '', departmentName: '' });
              setIsEditMode(false);
            }}
          >
            Cancel
          </button>
        )}
      </form>
      <h1>Departments</h1>
     <div className='table'>
      <table border="1" cellPadding="5" style={{ marginBottom: '20px' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Department Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {department.map((d) => (
            <tr key={d.departmentID}>
              <td>{d.departmentID}</td>
              <td>{d.departmentName}</td>
              <td>
                <button onClick={() => handleUpdate(d)}>Edit</button><br/>
                <button className='secondbtn' onClick={()=>handleDelete(d.departmentID)}>Cancel</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
</div>
      
    </>
  )
}

export default ManageDepartment