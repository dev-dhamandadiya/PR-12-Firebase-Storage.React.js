import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
} from "./features/Employee/EmployeSlice";

function App() {
  const dispatch = useDispatch();

  const { employees, loading } = useSelector(
    (state) => state.employees
  );

  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    salary: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    dispatch(getAllEmployees());
  }, [dispatch]);

  const validateForm = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Employee name is required";
    }

    if (!formData.designation.trim()) {
      newErrors.designation = "Designation is required";
    }

    if (!formData.salary) {
      newErrors.salary = "Salary is required";
    } else if (Number(formData.salary) <= 0) {
      newErrors.salary = "Salary must be greater than 0";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (editId) {
      dispatch(
        updateEmployee({
          id: editId,
          employee: formData,
        })
      );

      setEditId(null);
    } else {
      dispatch(addEmployee(formData));
    }

    setFormData({
      name: "",
      designation: "",
      salary: "",
    });

    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleEdit = (employee) => {
    setEditId(employee.id);

    setFormData({
      name: employee.name,
      designation: employee.designation,
      salary: employee.salary,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      dispatch(deleteEmployee(id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold text-center text-slate-800 mb-10">
          👨‍💼 Employee Management System
        </h1>

        {/* Form Section */}

        <div className="bg-white rounded-3xl shadow-xl p-8 mb-10">
          <h2 className="text-3xl font-bold text-slate-700 mb-6">
            {editId ? "✏️ Update Employee" : "➕ Add Employee"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid md:grid-cols-3 gap-5"
          >
            <div>
              <input
                type="text"
                name="name"
                placeholder="Employee Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <input
                type="text"
                name="designation"
                placeholder="Designation"
                value={formData.designation}
                onChange={handleChange}
                className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              {errors.designation && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.designation}
                </p>
              )}
            </div>

            <div>
              <input
                type="number"
                name="salary"
                placeholder="Salary"
                value={formData.salary}
                onChange={handleChange}
                className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              {errors.salary && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.salary}
                </p>
              )}
            </div>

            <button
              type="submit"
              className={`md:col-span-3 text-white py-3 rounded-xl font-semibold transition ${
                editId
                  ? "bg-yellow-500 hover:bg-yellow-600"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {editId ? "Update Employee" : "Add Employee"}
            </button>
          </form>
        </div>

        {/* Employee Table */}

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="flex justify-between items-center p-6 border-b">
            <h2 className="text-3xl font-bold text-slate-700">
              👨‍💼 Employees List
            </h2>

            <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full font-semibold">
              Total Employees : {employees.length}
            </span>
          </div>

          {loading ? (
            <div className="text-center p-10 text-xl">
              Loading...
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="p-4">#</th>
                    <th className="p-4">Name</th>
                    <th className="p-4">Designation</th>
                    <th className="p-4">Salary</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {employees.length > 0 ? (
                    employees.map((employee, index) => (
                      <tr
                        key={employee.id}
                        className="border-b hover:bg-slate-50"
                      >
                        <td className="p-4 text-center">
                          {index + 1}
                        </td>

                        <td className="p-4 font-medium">
                          {employee.name}
                        </td>

                        <td className="p-4">
                          {employee.designation}
                        </td>

                        <td className="p-4 font-bold text-green-600">
                          ₹{employee.salary}
                        </td>

                        <td className="p-4">
                          <div className="flex justify-center gap-3">
                            <button
                              onClick={() => handleEdit(employee)}
                              className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() =>
                                handleDelete(employee.id)
                              }
                              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="5"
                        className="text-center p-10 text-slate-500"
                      >
                        No Employees Found 👨‍💼
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;

