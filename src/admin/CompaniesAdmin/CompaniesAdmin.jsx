import { useEffect, useState } from "react";

export default function CompaniesAdmin() {
  const API = "http://localhost:5000/api/companies";

  const [companies, setCompanies] = useState([]);
  const [name, setName] = useState("");
  const [logo, setLogo] = useState(null);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const loadCompanies = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setCompanies(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadCompanies();
  }, []);

  const addCompany = async () => {
    if (!name.trim()) {
      setMessage("Company name required");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("name", name);

      if (logo) {
        formData.append("logo", logo);
      }

      const res = await fetch(API, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Failed");
      }

      setName("");
      setLogo(null);
      setMessage("Company Added");

      loadCompanies();
    } catch (err) {
      console.log(err);
      setMessage("Error");
    } finally {
      setLoading(false);
    }
  };

  const updateCompany = async () => {
    try {
      const res = await fetch(`${API}/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed");
      }

      setEditId(null);
      setName("");
      setLogo(null);

      setMessage("Company Updated");

      loadCompanies();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteCompany = async (id) => {
    const ok = window.confirm("Delete company?");
    if (!ok) return;

    try {
      await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      loadCompanies();
    } catch (err) {
      console.log(err);
    }
  };

  const startEdit = (company) => {
    setEditId(company.id);
    setName(company.name);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* FORM */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-2xl font-black mb-5">
          {editId ? "Edit Company" : "Add Company"}
        </h2>

        {message && (
          <p className="mb-4 text-green-600 font-semibold">
            {message}
          </p>
        )}

        <div className="space-y-4">

          <input
            type="text"
            placeholder="Company Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-3 rounded-xl"
          />

          {!editId && (
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setLogo(e.target.files[0])}
              className="w-full"
            />
          )}

          {logo && (
            <img
              src={URL.createObjectURL(logo)}
              alt="preview"
              className="h-20 w-20 object-cover rounded-xl border"
            />
          )}

          <button
            onClick={editId ? updateCompany : addCompany}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
          >
            {loading
              ? "Loading..."
              : editId
              ? "Update Company"
              : "Add Company"}
          </button>

          {editId && (
            <button
              onClick={() => {
                setEditId(null);
                setName("");
                setLogo(null);
              }}
              className="ml-3 bg-gray-500 text-white px-6 py-3 rounded-xl"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-black mb-5">
          Companies List
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-100">
                <th className="p-3 text-left">Logo</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {companies.map((company) => (
                <tr
                  key={company.id}
                  className="border-b"
                >
                  <td className="p-3">
                    {company.logo ? (
                      <img
                        src={`http://localhost:5000/uploads/companies/${company.logo}`}
                        alt={company.name}
                        className="h-14 w-14 object-cover rounded-lg border"
                      />
                    ) : (
                      <div className="h-14 w-14 flex items-center justify-center border rounded-lg text-xs">
                        No Logo
                      </div>
                    )}
                  </td>

                  <td className="p-3 font-semibold">
                    {company.name}
                  </td>

                  <td className="p-3 text-center space-x-2">
                    <button
                      onClick={() => startEdit(company)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        deleteCompany(company.id)
                      }
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>
      </div>

    </div>
  );
}