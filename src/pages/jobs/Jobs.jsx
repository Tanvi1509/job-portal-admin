import { useState } from 'react';
import { Plus, Search, Filter, MapPin, DollarSign, Users, Calendar, Briefcase } from 'lucide-react';
import { jobsData } from '../../data/mockData';
import {
  Card, StatusBadge, Badge, PageHeader, Table, Btn
} from '../../components/ui/index';

const typeColors = {
  'Full-time': 'blue',
  'Part-time': 'purple',
  'Contract': 'yellow',
  'Internship': 'cyan',
};

const Jobs = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [viewMode, setViewMode] = useState('table');
  const [showModal, setShowModal] = useState(false);

  const statuses = ['All', 'Active', 'Closed', 'Draft'];
  const types = ['All', 'Full-time', 'Part-time', 'Contract'];

  const filtered = jobsData.filter(j =>
    (statusFilter === 'All' || j.status === statusFilter) &&
    (typeFilter === 'All' || j.type === typeFilter) &&
    (j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.company.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Job Listings"
        subtitle={`${jobsData.length} total jobs`}
        action={
          <Btn onClick={() => setShowModal(true)}>
            <Plus size={16} /> Post New Job
          </Btn>
        }
      />

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search jobs or companies..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {statuses.map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${statusFilter === s ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                {s}
              </button>
            ))}
          </div>

          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          >
            {types.map(t => <option key={t}>{t}</option>)}
          </select>

          <div className="flex rounded-xl border border-slate-200 overflow-hidden ml-auto">
            {['table', 'grid'].map(m => (
              <button
                key={m}
                onClick={() => setViewMode(m)}
                className={`px-3 py-2 text-xs font-medium capitalize transition-colors ${viewMode === m ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Table view */}
      {viewMode === 'table' ? (
        <Card>
          <Table headers={['Job Title', 'Company', 'Location', 'Type', 'Salary', 'Applications', 'Status', 'Posted', 'Actions']}>
            {filtered.map(job => (
              <tr key={job.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-5 py-3.5">
                  <div>
                    <p className="font-medium text-slate-800 text-sm">{job.title}</p>
                    <p className="text-xs text-slate-400">{job.category}</p>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-600">{job.company}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1.5 text-sm text-slate-500">
                    <MapPin size={12} />
                    {job.location}
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <Badge color={typeColors[job.type] || 'gray'}>{job.type}</Badge>
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-600">{job.salary}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1.5 text-sm text-slate-600">
                    <Users size={12} />
                    {job.applications}
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={job.status} />
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-500">{job.posted}</td>
                <td className="px-5 py-3.5">
                  <div className="flex gap-2">
                    <Btn size="sm" variant="outline">Edit</Btn>
                    <Btn size="sm" variant="ghost">View</Btn>
                  </div>
                </td>
              </tr>
            ))}
          </Table>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-400">
              <Briefcase size={32} className="mx-auto mb-3 opacity-30" />
              <p>No jobs found</p>
            </div>
          )}
        </Card>
      ) : (
        /* Grid view */
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(job => (
            <Card key={job.id} className="p-5 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Briefcase size={18} className="text-blue-600" />
                </div>
                <StatusBadge status={job.status} />
              </div>
              <h3 className="font-semibold text-slate-800 mb-1">{job.title}</h3>
              <p className="text-sm text-slate-500 mb-3">{job.company}</p>
              <div className="space-y-1.5 text-xs text-slate-500 mb-4">
                <div className="flex items-center gap-1.5"><MapPin size={11} /> {job.location}</div>
                <div className="flex items-center gap-1.5"><DollarSign size={11} /> {job.salary}</div>
                <div className="flex items-center gap-1.5"><Users size={11} /> {job.applications} applications</div>
                <div className="flex items-center gap-1.5"><Calendar size={11} /> Posted {job.posted}</div>
              </div>
              <div className="flex gap-2">
                <Badge color={typeColors[job.type] || 'gray'}>{job.type}</Badge>
                <Badge color="gray">{job.category}</Badge>
              </div>
              <div className="flex gap-2 mt-4">
                <Btn size="sm" variant="primary" className="flex-1 justify-center">View</Btn>
                <Btn size="sm" variant="outline">Edit</Btn>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add Job Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-lg p-6">
            <h2 className="text-lg font-bold text-slate-800 mb-5">Post New Job</h2>
            <div className="space-y-4">
              {[
                { label: 'Job Title', placeholder: 'e.g. Senior React Developer' },
                { label: 'Company', placeholder: 'Company name' },
                { label: 'Location', placeholder: 'City, State or Remote' },
                { label: 'Salary Range', placeholder: 'e.g. $80k–$100k' },
              ].map(field => (
                <div key={field.label}>
                  <label className="block text-sm font-medium text-slate-700 mb-1">{field.label}</label>
                  <input
                    type="text"
                    placeholder={field.placeholder}
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400"
                  />
                </div>
              ))}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                  <select className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30">
                    <option>Full-time</option><option>Part-time</option><option>Contract</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                  <select className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30">
                    <option>Engineering</option><option>Design</option><option>Marketing</option><option>Data</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                <textarea rows={3} placeholder="Job description..." className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 resize-none" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Btn className="flex-1 justify-center">Post Job</Btn>
              <Btn variant="outline" onClick={() => setShowModal(false)}>Cancel</Btn>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Jobs;
