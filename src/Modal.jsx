const Modal = ({studentName,setStudentName,studentDept,setStudentDept,studentRegisterNo,setStudentRegisterNo,editId,handleSubmit}) => {
  

  return (
    <>
      <div className="modal fade" id="studentList">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <div className="modal-title"><h3>{editId ? "Edit Student" : "Add Student"}</h3></div>
                  <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                  <form action="" onSubmit={(e)=>handleSubmit(e)}>
                    <div className="mt-2">
                      <label htmlFor="studentName" className="form-label">Student Name</label>
                      <input type="text" className="form-control" placeholder="Enter Student Name" id="studentName" value={studentName} onChange={(e)=>setStudentName(e.target.value)} 
                      autoFocus/>
                    </div>
                    <div className="mt-2">
                      <label htmlFor="studentDepartment" className="form-label">Student Department</label>
                      <input type="text" className="form-control" placeholder="Enter Department Name" id="studentDepartment" value={studentDept} onChange={(e)=>setStudentDept(e.target.value)} />
                    </div>
                    <div className="mt-2">
                      <label htmlFor="studentNumber" className="form-label">Student Number</label>
                      <input type="text" className="form-control" placeholder="Enter Department Name" id="studentNumber" value={studentRegisterNo} onChange={(e)=>setStudentRegisterNo(e.target.value)} />
                    </div>
                    <div className="d-flex justify-content-end">
                      <button className="btn btn-primary mt-3"type="submit">{editId ? "Update" : "Add"}</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
      </div>
    </>
  )
}

export default Modal