import { useEffect, useState } from "react";
import axios from "axios";
import {
  Eye,
  FileText,
  Mail,
  Phone,
  User,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  X,
  Building2,
  MapPin,
  RefreshCcw,
  Search,
  BriefcaseBusiness,
} from "lucide-react";

// 🌟 Local development matrum Netlify production renduக்கும் dynamic-ah set panniyaachu
const API_URL = import.meta.env.VITE_DB_HOST || "http://localhost:5000";

export default function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [popup, setPopup] = useState(null);
  const [search, setSearch] = useState("");

  const showPopup = (type, message) => {
    setPopup({ type, message });
    setTimeout(() => setPopup(null), 3000);
  };

  const getValue = (app, keys, fallback = "Not Provided") => {
    for (const key of keys) {
      const value = app?.[key];

      if (
        value !== undefined &&
        value !== null &&
        value !== "" &&
        value !== "Pending" &&
        value !== "N/A"
      ) {
        return value;
      }
    }

    return fallback;
  };

  const fetchApplications = async () => {
    try {
      setLoading(true);

      let backendApplications = [];

      try {
        const res = await axios.get(`${API_URL}/api/applications`);
        backendApplications = res.data.data || [];
      } catch {
        backendApplications = [];
      }

      const localApplications =
        JSON.parse(localStorage.getItem("jobApplications")) || [];

      setApplications([...localApplications, ...backendApplications]);
    } catch (error) {
      console.error(error);
      showPopup("error", "Failed to load applications");
    } finally {
      setLoading(false);
    }
  };

  const deleteApplication = async (application) => {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    try {
      const localApplications =
        JSON.parse(localStorage.getItem("jobApplications")) || [];

      const isLocal = localApplications.some(
        (item) => item.id === application.id
      );

      if (isLocal) {
        const updatedLocal = localApplications.filter(
          (item) => item.id !== application.id
        );

        localStorage.setItem("jobApplications", JSON.stringify(updatedLocal));

        setApplications((prev) =>
          prev.filter((item) => item.id !== application.id)
        );

        showPopup("success", "Application deleted successfully");
        return;
      }

      await axios.delete(`${API_URL}/api/applications/${application.id}`);

      setApplications((prev) =>
        prev.filter((item) => item.id !== application.id)
      );

      showPopup("success", "Application deleted successfully");
    } catch (error) {
      showPopup(
        "error",
        error?.response?.data?.message || "Unable to delete application"
      );
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const filteredApplications = applications.filter((app) => {
    const name = getValue(app, ["name", "full_name"], "");
    const email = getValue(app, ["email"], "");
    const phone = getValue(app, ["phone"], "");
    const jobTitle = getValue(app, ["job_title", "title", "jobTitle"], "");
    const company = getValue(app, ["company", "company_name"], "");
    const location = getValue(app, ["location"], "");
    const message = getValue(app, ["message"], "");

    return `${name} ${email} ${phone} ${jobTitle} ${company} ${location} ${message}`
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0F3FA] via-[#F7F9FD] to-[#EEF3FB] p-4 text-[#395886] md:p-6">
      {popup && (
        <div className="fixed left-1/2 top-5 z-[9999] -translate-x-1/2 px-4">
          <div className="flex w-[calc(100vw-32px)] max-w-[430px] items-center gap-3 rounded-3xl border border-[#D5DEEF] bg-white px-5 py-4 shadow-xl">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                popup.type === "success"
                  ? "bg-green-100 text-green-600"
                  : "bg-orange-100 text-orange-600"
              }`}
            >
              {popup.type === "success" ? (
                <CheckCircle2 size={22} />
              ) : (
                <AlertTriangle size={22} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-black text-[#395886]">
                {popup.type === "success" ? "Success" : "Notice"}
              </h3>
              <p className="break-words text-sm font-semibold text-[#395886]/60">
                {popup.message}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPopup(null)}
              className="rounded-xl p-2 hover:bg-[#F0F3FA]"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-[1400px] space-y-5">
        <section className="rounded-[30px] border border-[#D5DEEF] bg-white p-6 shadow-[0_10px_30px_rgba(57,88,134,0.08)] md:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#D5DEEF] bg-[#F0F3FA] px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-[#638ECB]">
                <FileText size={16} />
                Admin Panel
              </p>

              <h1 className="mt-4 text-4xl font-black tracking-tight text-[#395886] md:text-5xl">
                Applications
              </h1>

              <p className="mt-2 text-sm font-semibold leading-6 text-[#395886]/60 md:text-base">
                Manage and review candidate applications.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex">
              <div className="rounded-3xl border border-[#D5DEEF] bg-gradient-to-br from-white to-[#F7F9FD] px-6 py-5 shadow-sm">
                <p className="text-xs font-black uppercase tracking-widest text-[#638ECB]">
                  Total
                </p>
                <h2 className="text-2xl font-black text-[#395886]">
                  {applications.length}
                </h2>
              </div>

              <div className="rounded-3xl border border-[#D5DEEF] bg-gradient-to-br from-white to-[#F7F9FD] px-6 py-5 shadow-sm">
                <p className="text-xs font-black uppercase tracking-widest text-[#638ECB]">
                  Showing
                </p>
                <h2 className="text-2xl font-black text-[#395886]">
                  {filteredApplications.length}
                </h2>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[30px] border border-[#D5DEEF] bg-white p-4 shadow-[0_10px_30px_rgba(57,88,134,0.08)]">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="flex min-h-[56px] flex-1 items-center gap-3 rounded-3xl border border-[#D5DEEF] bg-white px-5 shadow-sm">
              <Search size={19} className="shrink-0 text-[#638ECB]" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email, job, company, location..."
                className="w-full bg-transparent text-sm font-bold text-[#395886] outline-none placeholder:text-[#395886]/40"
              />
            </div>

            <button
              type="button"
              onClick={fetchApplications}
              className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-3xl bg-[#395886] px-7 text-sm font-black text-white shadow-lg transition hover:bg-[#4B6A99]"
            >
              <RefreshCcw size={17} />
              Refresh
            </button>
          </div>
        </section>

        {loading ? (
          <div className="rounded-[30px] border border-[#D5DEEF] bg-white p-10 text-center shadow-[0_10px_30px_rgba(57,88,134,0.08)]">
            <p className="font-black text-[#395886]">Loading applications...</p>
          </div>
        ) : filteredApplications.length === 0 ? (
          <div className="rounded-[30px] border border-[#D5DEEF] bg-white p-10 text-center shadow-[0_10px_30px_rgba(57,88,134,0.08)]">
            <p className="font-black text-[#395886]">No applications found</p>
            <p className="mt-2 text-sm font-semibold text-[#395886]/60">
              Try another search keyword.
            </p>
          </div>
        ) : (
          <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {filteredApplications.map((app) => {
              const name = getValue(app, ["name", "full_name"]);
              const email = getValue(app, ["email"]);
              const phone = getValue(app, ["phone"]);
              const jobTitle = getValue(app, [
                "job_title",
                "title",
                "jobTitle",
              ]);
              const company = getValue(app, ["company", "company_name"]);
              const location = getValue(app, ["location"]);
              const message = getValue(app, ["message"], "No message");
              const resume = getValue(app, ["resume", "resume_url", "cv"], "");

              const resumeLink =
                resume && resume.startsWith("http")
                  ? resume
                  : resume
                  ? `${API_URL}${resume}`
                  : "";

              return (
                <article
                  key={app.id}
                  className="rounded-[30px] border border-[#D5DEEF] bg-white p-6 shadow-[0_10px_30px_rgba(57,88,134,0.08)] transition hover:border-[#8AAEE0] hover:shadow-[0_14px_40px_rgba(57,88,134,0.12)]"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex min-w-0 flex-1 gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#395886] to-[#638ECB] text-white">
                        <User size={22} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h2 className="break-words text-xl font-black leading-tight text-[#395886] md:text-2xl">
                          {name}
                        </h2>

                        <p className="mt-1 break-words text-xs font-black uppercase tracking-widest text-[#638ECB]">
                          Application ID: {app.id || "Not Provided"}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteApplication(app)}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-50 to-red-100 px-4 py-3 text-sm font-black text-red-600 transition hover:from-red-600 hover:to-red-600 hover:text-white"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>

                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <div className="min-w-0 rounded-2xl border border-[#D5DEEF] bg-gradient-to-br from-[#F8FAFD] to-[#EEF3FB] p-4">
                      <p className="mb-3 text-xs font-black uppercase tracking-widest text-[#638ECB]">
                        Contact
                      </p>

                      <p className="flex min-w-0 items-start gap-2 text-sm font-bold text-[#395886]">
                        <Mail size={16} className="mt-0.5 shrink-0" />
                        <span className="min-w-0 break-all">{email}</span>
                      </p>

                      <p className="mt-2 flex min-w-0 items-start gap-2 text-sm font-bold text-[#395886]/70">
                        <Phone size={16} className="mt-0.5 shrink-0" />
                        <span className="min-w-0 break-words">{phone}</span>
                      </p>
                    </div>

                    <div className="min-w-0 rounded-2xl border border-[#D5DEEF] bg-gradient-to-br from-[#F8FAFD] to-[#EEF3FB] p-4">
                      <p className="mb-3 text-xs font-black uppercase tracking-widest text-[#638ECB]">
                        Job Details
                      </p>

                      <p className="flex min-w-0 items-start gap-2 text-sm font-bold text-[#395886]">
                        <BriefcaseBusiness
                          size={16}
                          className="mt-0.5 shrink-0"
                        />
                        <span className="min-w-0 break-words">{jobTitle}</span>
                      </p>

                      <p className="mt-2 flex min-w-0 items-start gap-2 text-sm font-bold text-[#395886]/70">
                        <Building2 size={16} className="mt-0.5 shrink-0" />
                        <span className="min-w-0 break-words">{company}</span>
                      </p>

                      <p className="mt-2 flex min-w-0 items-start gap-2 text-sm font-bold text-[#395886]/70">
                        <MapPin size={16} className="mt-0.5 shrink-0" />
                        <span className="min-w-0 break-words">{location}</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-[#D5DEEF] bg-white p-4">
                    <p className="mb-2 text-xs font-black uppercase tracking-widest text-[#638ECB]">
                      Message
                    </p>

                    <p className="break-words text-sm font-semibold leading-7 text-[#395886]/70">
                      {message}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    {resumeLink ? (
                      <a
                        href={resumeLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#395886] to-[#638ECB] px-5 py-3 text-sm font-black text-white shadow-md transition hover:opacity-90"
                      >
                        <Eye size={16} />
                        View CV
                      </a>
                    ) : (
                      <span className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#D5DEEF] bg-[#F0F3FA] px-5 py-3 text-sm font-black text-[#395886]/60">
                        <FileText size={16} />
                        No CV
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </div>
    </div>
  );
}