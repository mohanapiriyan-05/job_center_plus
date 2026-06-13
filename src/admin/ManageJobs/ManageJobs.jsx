import { useEffect, useState } from "react";
import axios from "axios";
import {
  Trash2,
  Briefcase,
  MapPin,
  Building2,
  RefreshCcw,
  Search,
  Clock3,
  Wallet,
  Tag,
} from "lucide-react";

const API_URL = "http://localhost:5000";

export default function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const getValue = (value, fallback = "N/A") => {
    if (value === undefined || value === null || value === "" || value === "Pending") {
      return fallback;
    }

    return value;
  };

  const fetchJobs = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API_URL}/api/jobs`, {
        headers: {
          "Cache-Control": "no-cache",
        },
      });

      if (res.data.success) {
        setJobs(res.data.data || []);
      } else {
        setJobs([]);
      }
    } catch (err) {
      console.log(err);
      alert("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const deleteJob = async (id) => {
    if (!window.confirm("Delete this job?")) return;

    try {
      await axios.delete(`${API_URL}/api/jobs/${id}`);
      await fetchJobs();
    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const q = search.toLowerCase();

    const company = getValue(job.company, "").toLowerCase();
    const title = getValue(job.title, "").toLowerCase();
    const location = getValue(job.location, "").toLowerCase();
    const type = getValue(job.type, "").toLowerCase();
    const category = getValue(job.category, "").toLowerCase();

    return (
      company.includes(q) ||
      title.includes(q) ||
      location.includes(q) ||
      type.includes(q) ||
      category.includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-[#F0F3FA] p-4 text-[#395886] md:p-6">
      <div className="mx-auto max-w-[1400px] space-y-5">
        <section className="rounded-3xl border border-[#D5DEEF] bg-white p-6 shadow-sm md:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#D5DEEF] bg-[#F0F3FA] px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-[#638ECB]">
                <Briefcase size={16} />
                Admin Panel
              </p>

              <h1 className="mt-4 text-3xl font-black text-[#395886] md:text-4xl">
                Manage Jobs
              </h1>

              <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-[#395886]/60">
                View, search and manage all job vacancies in one place.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex">
              <div className="rounded-2xl border border-[#D5DEEF] bg-[#F0F3FA] px-5 py-4">
                <p className="text-xs font-black uppercase tracking-widest text-[#638ECB]">
                  Total
                </p>
                <h2 className="text-2xl font-black text-[#395886]">
                  {jobs.length}
                </h2>
              </div>

              <div className="rounded-2xl border border-[#D5DEEF] bg-[#F0F3FA] px-5 py-4">
                <p className="text-xs font-black uppercase tracking-widest text-[#638ECB]">
                  Showing
                </p>
                <h2 className="text-2xl font-black text-[#395886]">
                  {filteredJobs.length}
                </h2>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-[#D5DEEF] bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="flex min-h-[52px] flex-1 items-center gap-3 rounded-2xl border border-[#D5DEEF] bg-[#F0F3FA] px-4">
              <Search size={19} className="shrink-0 text-[#638ECB]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search company, title, category or location..."
                className="w-full bg-transparent text-sm font-bold text-[#395886] outline-none placeholder:text-[#395886]/40"
              />
            </div>

            <button
              type="button"
              onClick={fetchJobs}
              disabled={loading}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#395886] px-6 text-sm font-black text-white shadow-md transition hover:bg-[#638ECB] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCcw size={17} className={loading ? "animate-spin" : ""} />
              {loading ? "Refreshing..." : "Refresh"}
            </button>
          </div>
        </section>

        <section className="hidden overflow-hidden rounded-3xl border border-[#D5DEEF] bg-white shadow-sm lg:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-[#F0F3FA]">
                <tr className="text-xs font-black uppercase tracking-widest text-[#638ECB]">
                  <th className="px-5 py-4">Company</th>
                  <th className="px-5 py-4">Job Title</th>
                  <th className="px-5 py-4">Location</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Salary</th>
                  <th className="px-5 py-4">Days Left</th>
                  <th className="px-5 py-4 text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#D5DEEF]">
                {loading ? (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-5 py-10 text-center font-black text-[#395886]/60"
                    >
                      Loading jobs...
                    </td>
                  </tr>
                ) : filteredJobs.length === 0 ? (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-5 py-10 text-center font-black text-[#395886]/60"
                    >
                      No jobs found
                    </td>
                  </tr>
                ) : (
                  filteredJobs.map((job) => (
                    <tr key={job.id} className="transition hover:bg-[#F0F3FA]/70">
                      <td className="px-5 py-4">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#D5DEEF] text-[#395886]">
                            <Building2 size={20} />
                          </div>

                          <div className="min-w-0">
                            <p className="max-w-[220px] break-words font-black text-[#395886]">
                              {getValue(job.company)}
                            </p>
                            <p className="text-xs font-bold text-[#638ECB]">
                              ID: {getValue(job.id)}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="max-w-[220px] break-words font-bold text-[#395886]">
                          {getValue(job.title)}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="flex max-w-[180px] items-start gap-2 break-words text-sm font-bold text-[#395886]/70">
                          <MapPin size={16} className="mt-0.5 shrink-0" />
                          {getValue(job.location)}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-full bg-[#D5DEEF] px-4 py-2 text-xs font-black text-[#395886]">
                          {getValue(job.type)}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <p className="max-w-[150px] break-words text-sm font-bold text-[#395886]/70">
                          {getValue(job.category)}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="max-w-[150px] break-words font-black text-[#395886]">
                          {getValue(job.salary)}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="max-w-[130px] break-words text-sm font-bold text-[#395886]/70">
                          {getValue(job.days_left)}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-center">
                        <button
                          type="button"
                          onClick={() => deleteJob(job.id)}
                          className="inline-flex items-center justify-center rounded-xl bg-red-50 p-3 text-red-600 transition hover:bg-red-600 hover:text-white"
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 lg:hidden">
          {loading ? (
            <div className="rounded-3xl border border-[#D5DEEF] bg-white p-8 text-center shadow-sm">
              <p className="font-black text-[#395886]">Loading jobs...</p>
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="rounded-3xl border border-[#D5DEEF] bg-white p-8 text-center shadow-sm">
              <p className="font-black text-[#395886]">No jobs found</p>
            </div>
          ) : (
            filteredJobs.map((job) => (
              <article
                key={job.id}
                className="rounded-3xl border border-[#D5DEEF] bg-white p-5 shadow-sm transition hover:border-[#8AAEE0] hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 flex-1 items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#395886] text-white">
                      <Building2 size={22} />
                    </div>

                    <div className="min-w-0">
                      <h2 className="break-words text-xl font-black leading-tight text-[#395886]">
                        {getValue(job.company)}
                      </h2>

                      <p className="mt-1 break-words text-sm font-bold text-[#638ECB]">
                        {getValue(job.title)}
                      </p>

                      <p className="mt-1 text-xs font-black uppercase tracking-widest text-[#395886]/45">
                        Job ID: {getValue(job.id)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteJob(job.id)}
                    className="inline-flex shrink-0 items-center justify-center rounded-xl bg-red-50 p-3 text-red-600 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="mt-5 grid gap-3 rounded-2xl border border-[#D5DEEF] bg-[#F0F3FA] p-4">
                  <p className="flex items-start gap-2 break-words text-sm font-bold text-[#395886]">
                    <MapPin size={16} className="mt-0.5 shrink-0" />
                    {getValue(job.location)}
                  </p>

                  <p className="flex items-start gap-2 break-words text-sm font-bold text-[#395886]">
                    <Briefcase size={16} className="mt-0.5 shrink-0" />
                    {getValue(job.type)}
                  </p>

                  <p className="flex items-start gap-2 break-words text-sm font-bold text-[#395886]">
                    <Tag size={16} className="mt-0.5 shrink-0" />
                    {getValue(job.category)}
                  </p>

                  <p className="flex items-start gap-2 break-words text-sm font-bold text-[#395886]">
                    <Wallet size={16} className="mt-0.5 shrink-0" />
                    Salary: {getValue(job.salary)}
                  </p>

                  <p className="flex items-start gap-2 break-words text-sm font-bold text-[#395886]">
                    <Clock3 size={16} className="mt-0.5 shrink-0" />
                    Days Left: {getValue(job.days_left)}
                  </p>
                </div>
              </article>
            ))
          )}
        </section>
      </div>
    </div>
  );
}