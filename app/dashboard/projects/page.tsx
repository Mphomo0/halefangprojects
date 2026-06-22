"use client";

import { useState } from "react";
import {
  dashboardProjects as initialProjects,
  formatCurrency,
  statusColors,
  generateId,
  type DashboardProject,
} from "@/lib/dashboard-data";
import { Plus, Pencil, Trash2, Search, FolderKanban } from "lucide-react";

const emptyProject = {
  title: "",
  category: "",
  location: "",
  status: "planning" as const,
  budget: 0,
  startDate: "",
  endDate: "",
  description: "",
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<DashboardProject[]>(initialProjects);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<DashboardProject, "id">>(emptyProject);

  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase()) ||
    p.location.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => {
    setForm(emptyProject);
    setEditingId(null);
    setShowForm(true);
  };

  const openEdit = (project: DashboardProject) => {
    setForm({
      title: project.title,
      category: project.category,
      location: project.location,
      status: project.status,
      budget: project.budget,
      startDate: project.startDate,
      endDate: project.endDate,
      description: project.description,
    });
    setEditingId(project.id);
    setShowForm(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setProjects(
        projects.map((p) => (p.id === editingId ? { ...p, ...form } : p))
      );
    } else {
      setProjects([
        ...projects,
        {
          id: generateId("dp"),
          ...form,
          budget: Number(form.budget),
        },
      ]);
    }
    setShowForm(false);
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      setProjects(projects.filter((p) => p.id !== id));
    }
  };

  const statuses = ["planning", "in-progress", "completed", "on-hold"] as const;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
          />
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-xl border border-border p-5 space-y-3"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground truncate">
                  {project.title}
                </h3>
                <p className="text-xs text-muted mt-0.5">
                  {project.category} &middot; {project.location}
                </p>
              </div>
              <span
                className={`shrink-0 text-[11px] font-medium px-2 py-0.5 rounded-full capitalize ml-2 ${statusColors[project.status]}`}
              >
                {project.status}
              </span>
            </div>
            <p className="text-sm text-muted line-clamp-2">{project.description}</p>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">Budget</span>
              <span className="font-semibold text-foreground">
                {formatCurrency(project.budget)}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-muted">
              <span>{project.startDate} &ndash; {project.endDate}</span>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-border">
              <button
                onClick={() => openEdit(project)}
                className="flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-dark transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit
              </button>
              <button
                onClick={() => handleDelete(project.id)}
                className="flex items-center gap-1.5 text-xs font-medium text-red-500 hover:text-red-600 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-16 text-muted">
            <FolderKanban className="w-10 h-10 mb-2 opacity-40" />
            <p className="text-sm">No projects found</p>
          </div>
        )}
      </div>

      {showForm && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setShowForm(false)}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto">
              <div className="px-6 py-5 border-b border-border flex items-center justify-between">
                <h2 className="font-semibold text-foreground">
                  {editingId ? "Edit Project" : "New Project"}
                </h2>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-muted hover:text-foreground text-sm"
                >
                  Close
                </button>
              </div>

              <form onSubmit={handleSave} className="px-6 py-5 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Project Title
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Category
                    </label>
                    <select
                      required
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                    >
                      <option value="">Select</option>
                      <option>Construction</option>
                      <option>Renovation</option>
                      <option>Roofing</option>
                      <option>Painting</option>
                      <option>Paving</option>
                      <option>Plumbing</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Status
                    </label>
                    <select
                      required
                      value={form.status}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          status: e.target.value as DashboardProject["status"],
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s}>
                          {s.charAt(0).toUpperCase() + s.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Location
                  </label>
                  <input
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Budget (ZAR)
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={form.budget}
                      onChange={(e) =>
                        setForm({ ...form, budget: Number(e.target.value) })
                      }
                      className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Start Date
                    </label>
                    <input
                      type="date"
                      required
                      value={form.startDate}
                      onChange={(e) =>
                        setForm({ ...form, startDate: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      End Date
                    </label>
                    <input
                      type="date"
                      required
                      value={form.endDate}
                      onChange={(e) =>
                        setForm({ ...form, endDate: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Description
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent resize-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2 text-sm font-medium text-muted hover:text-foreground border border-border rounded-lg hover:bg-cream transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium bg-accent text-white rounded-lg hover:bg-accent-dark transition-colors"
                  >
                    {editingId ? "Update Project" : "Create Project"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
