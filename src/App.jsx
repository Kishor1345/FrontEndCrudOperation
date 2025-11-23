import apiRequest from "./apiRequest";
import Modal from "./Modal";
import Table from "./Table";
import { useEffect, useState } from "react";
const App = () => {
  //useState hooks
  const [studentName, setStudentName] = useState("");
  const [studentDept, setStudentDept] = useState("");
  const [studentRegisterNo, setStudentRegisterNo] = useState("");
  const [editId, setEditId] = useState();
  const [search, setSearch] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [studentData, setStudentData] = useState([]);

  const modalElement = document.getElementById("studentList");
  const modal = bootstrap.Modal.getInstance(modalElement);
 
  // Data URl from json server
  // const API_URL="http://localhost:3500/studentDetails";

  //useEffect Hooks
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw Error("Data Not Found");
        const data = await response.json();
        setStudentData(data);
      } catch (err) {
        console.log(err);
      }
    };
    // SetTimeout Function
    setTimeout(() => {
      (async () => fetchData())();
    }, 3000);
  }, []);

  //Form submit function
  const handleSubmit = async (e) => {
    e.preventDefault();
    //Checking wheather form is empty
    if (studentName == "" || studentRegisterNo == "" || studentDept == "") {
      return alert("Please Enter Details");
    }
    //Updating Values
    else if (editId) {
      // Update local state
      const updatedList = studentData.map((item) =>
        item.id === editId
          ? {
              ...item,
              stdName: studentName,
              stdDept: studentDept,
              stdRegisterNo: studentRegisterNo,
            }
          : item
      );
      setStudentData(updatedList);
       modal.hide();
      // Prepare PATCH body
      // const myItem = {
      //   stdName: studentName,
      //   stdDept: studentDept,
      //   stdRegisterNo: studentRegisterNo
      // };
      const myItem = updatedList.filter((item) => {
        return item.id === editId;
      });

      const updateOptions = {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(myItem),
      };

      // ✅ Make sure to send PATCH to exact id
      console.log("PATCH URL:", `${API_URL}/${editId}`);
      // console.log("PATCH body:", myItem);

      const result = await apiRequest(`${API_URL}/${editId}`, updateOptions);
      if (result) setErrorMessage(result);

      // Clear form
      setEditId("");
      setStudentName("");
      setStudentDept("");
      setStudentRegisterNo("");
    } else {
      //Adding new Object
      const newDetail = {
        id: Date.now(),
        stdName: studentName,
        stdDept: studentDept,
        stdRegisterNo: studentRegisterNo,
      };
      const item = [...studentData, newDetail];
      setStudentData(item);
      setStudentDept("");
      setStudentName("");
      setStudentRegisterNo("");
      const postOptions = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newDetail),
      };

      const result = await apiRequest(API_URL, postOptions);
      if (result) setErrorMessage(result);
    }
    //hide the modal when input is submited
  };

  //selecting updating object value
  const handleEdit = (id) => {
    const edit = studentData.find((item) => item.id === id);
    setStudentName(edit.stdName);
    setStudentDept(edit.stdDept);
    setStudentRegisterNo(edit.stdRegisterNo);
    setEditId(id);
  };

  //Delete object
  const handleDelete = (id) => {
    const conformation = confirm("Sure You Want to Delete a record");
    if (conformation) {
      const filterRecord = studentData.filter((item) => {
        return item.id !== id;
      });
      setStudentData(filterRecord);
    } else {
      return;
    }
  };
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-12 d-flex align-items-center justify-content-center bg-success">
            <h3 className="m-2 text-white">CRUD OPERATION</h3>
          </div>
          <div className="col-12 mt-3 d-flex flex-column align-items-center justify-content-center">
            <button
              type="button"
              className="btn btn-success"
              data-bs-toggle="modal"
              data-bs-target="#studentList"
            >
              ADD DETAILS
            </button>
          </div>
        </div>
        <div className="container mt-3">
          <div className="col">
            <form action="">
              <input
                type="search"
                className="form-control"
                placeholder="Search"
                role="searchbox"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </form>
          </div>
        </div>
        <div>{errorMessage}</div>
        <Modal
          studentName={studentName}
          setStudentName={setStudentName}
          studentDept={studentDept}
          setStudentDept={setStudentDept}
          studentRegisterNo={studentRegisterNo}
          setStudentRegisterNo={setStudentRegisterNo}
          studentData={studentData}
          setStudentData={setStudentData}
          editId={editId}
          setEditId={setEditId}
          handleSubmit={handleSubmit}
        />
        <Table
          studentData={studentData.filter((item) =>
            item.stdName.toLowerCase().includes(search)
          )}
          setStudentName={setStudentName}
          setStudentDept={setStudentDept}
          setStudentRegisterNo={setStudentRegisterNo}
          setEditId={setEditId}
          setStudentData={setStudentData}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      </div>
    </>
  );
};

export default App;
