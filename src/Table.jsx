
const Table = ({studentData,handleEdit,handleDelete}) => {
  return (
    <>
    <div className="container mt-3">
      <table className="table table-bordered text-center table-striped">
        <thead className="">
          <tr>
            <th>SNO</th>
            <th>STUDENT NAME</th>
            <th>STUDENT DEPARTMENT</th>
            <th>STUDENT NUMBER</th>
          </tr>
        </thead>
        {studentData==null?`No Record`:
        <tbody>
          {
            studentData.map(({stdName,stdDept,stdRegisterNo,id},index)=>{
              return (<tr key={index}>
                <td>{index+1}</td>
                <td>{stdName}</td>
                <td>{stdDept}</td>
                <td>{stdRegisterNo} <button className="btn btn-primary"  data-bs-toggle="modal" data-bs-target="#studentList" onClick={()=>{
                  handleEdit(id)
                }}>Edit</button><button className="btn btn-danger ms-3" onClick={()=>{
                  handleDelete(id)
                }}>Delete</button></td>
              </tr>)
            })
          }
        </tbody>
        
        }
      </table>
    </div>
    </>
  )
}

export default Table