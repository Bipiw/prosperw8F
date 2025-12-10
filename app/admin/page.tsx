'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, TrendingUp, Activity, LogOut, UserPlus, Edit, Trash2, X, Upload, Download, Search, Filter } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

interface Member {
  id: number
  name: string
  role: string
  wing: string
  joinDate: string
}

export default function AdminDashboard() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [members, setMembers] = useState<Member[]>([
    { id: 1, name: 'አበበ ተስፋዬ', role: 'Member', wing: 'Young Men', joinDate: '2024-01-15' },
    { id: 2, name: 'ብርሃኑ መኮንን', role: 'Member', wing: 'Young Men', joinDate: '2024-02-20' },
    { id: 3, name: 'ሄለን ገብረ', role: 'Coordinator', wing: 'Women', joinDate: '2024-01-10' },
    { id: 4, name: 'ሳራ አለማየሁ', role: 'Member', wing: 'Women', joinDate: '2024-03-05' },
    { id: 5, name: 'ዳዊት ሃይሉ', role: 'Leader', wing: 'Young Men', joinDate: '2023-12-01' },
  ])
  
  // Modal states
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedMember, setSelectedMember] = useState<Member | null>(null)
  
  // Form state
  const [formData, setFormData] = useState<Omit<Member, 'id'>>({
    name: '',
    role: 'Member',
    wing: 'Young Men',
    joinDate: new Date().toISOString().split('T')[0]
  })
  
  // Search and filter
  const [searchTerm, setSearchTerm] = useState('')
  const [filterWing, setFilterWing] = useState('All')
  const [filterRole, setFilterRole] = useState('All')

  useEffect(() => {
    const auth = localStorage.getItem('isAuthenticated')
    if (auth === 'true') {
      setIsAuthenticated(true)
    } else {
      router.push('/login')
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    router.push('/login')
  }

  // CRUD Operations
  const handleAddMember = () => {
    const newMember: Member = {
      id: Math.max(...members.map(m => m.id), 0) + 1,
      ...formData
    }
    setMembers([...members, newMember])
    setShowAddModal(false)
    resetForm()
  }
  
  const handleEditMember = () => {
    if (selectedMember) {
      setMembers(members.map(m => 
        m.id === selectedMember.id 
          ? { ...selectedMember, ...formData }
          : m
      ))
      setShowEditModal(false)
      setSelectedMember(null)
      resetForm()
    }
  }
  
  const handleDeleteMember = () => {
    if (selectedMember) {
      setMembers(members.filter(m => m.id !== selectedMember.id))
      setShowDeleteModal(false)
      setSelectedMember(null)
    }
  }
  
  const resetForm = () => {
    setFormData({
      name: '',
      role: 'Member',
      wing: 'Young Men',
      joinDate: new Date().toISOString().split('T')[0]
    })
  }
  
  const openEditModal = (member: Member) => {
    setSelectedMember(member)
    setFormData({
      name: member.name,
      role: member.role,
      wing: member.wing,
      joinDate: member.joinDate
    })
    setShowEditModal(true)
  }
  
  const openDeleteModal = (member: Member) => {
    setSelectedMember(member)
    setShowDeleteModal(true)
  }
  
  // CSV Import
  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const text = event.target?.result as string
        const lines = text.split('\n').filter(line => line.trim())
        const headers = lines[0].split(',')
        
        const imported = lines.slice(1).map((line, index) => {
          const values = line.split(',')
          return {
            id: Math.max(...members.map(m => m.id), 0) + index + 1,
            name: values[0]?.trim() || '',
            role: values[1]?.trim() || 'Member',
            wing: values[2]?.trim() || 'Young Men',
            joinDate: values[3]?.trim() || new Date().toISOString().split('T')[0]
          }
        })
        
        setMembers([...members, ...imported])
        alert(`Successfully imported ${imported.length} members!`)
      }
      reader.readAsText(file)
    }
  }
  
  // CSV Export
  const handleExportCSV = () => {
    const csv = [
      ['Name', 'Role', 'Wing', 'Join Date'].join(','),
      ...filteredMembers.map(m => 
        [m.name, m.role, m.wing, m.joinDate].join(',')
      )
    ].join('\n')
    
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `members_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }
  
  // Filter members
  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesWing = filterWing === 'All' || member.wing === filterWing
    const matchesRole = filterRole === 'All' || member.role === filterRole
    return matchesSearch && matchesWing && matchesRole
  })

  const statsData = [
    { month: 'Jan', members: 5200, activities: 45 },
    { month: 'Feb', members: 5600, activities: 52 },
    { month: 'Mar', members: 6100, activities: 58 },
    { month: 'Apr', members: 6500, activities: 63 },
    { month: 'May', members: 6800, activities: 68 },
    { month: 'Jun', members: 6971, activities: 72 },
  ]

  const wingData = [
    { name: 'Young Men', value: 3044 },
    { name: 'Women', value: 3927 },
  ]

  if (!isAuthenticated) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg"
          >
            <Users className="w-12 h-12 mb-4" />
            <div className="text-4xl font-bold mb-2">6,971</div>
            <div className="text-blue-100">Total Members</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg"
          >
            <TrendingUp className="w-12 h-12 mb-4" />
            <div className="text-4xl font-bold mb-2">25%</div>
            <div className="text-green-100">Growth Rate</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg"
          >
            <Activity className="w-12 h-12 mb-4" />
            <div className="text-4xl font-bold mb-2">72</div>
            <div className="text-purple-100">Activities</div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-bold mb-4">Member Growth</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={statsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="members" stroke="#1E90FF" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-bold mb-4">Wing Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={wingData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#1E90FF" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <h2 className="text-xl font-bold">Member Management</h2>
            
            <div className="flex flex-wrap gap-3">
              <label className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition cursor-pointer">
                <Upload className="w-5 h-5" />
                Import CSV
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleImportCSV}
                  className="hidden"
                />
              </label>
              
              <button 
                onClick={handleExportCSV}
                className="flex items-center gap-2 bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition"
              >
                <Download className="w-5 h-5" />
                Export CSV
              </button>
              
              <button 
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 bg-prosperity-blue text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
              >
                <UserPlus className="w-5 h-5" />
                Add Member
              </button>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-prosperity-blue focus:border-transparent"
              />
            </div>
            
            <select
              value={filterWing}
              onChange={(e) => setFilterWing(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-prosperity-blue focus:border-transparent"
            >
              <option value="All">All Wings</option>
              <option value="Young Men">Young Men</option>
              <option value="Women">Women</option>
            </select>
            
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-prosperity-blue focus:border-transparent"
            >
              <option value="All">All Roles</option>
              <option value="Member">Member</option>
              <option value="Coordinator">Coordinator</option>
              <option value="Leader">Leader</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Wing</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Join Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredMembers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      No members found
                    </td>
                  </tr>
                ) : (
                  filteredMembers.map((member) => (
                    <motion.tr 
                      key={member.id} 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{member.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{member.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{member.role}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{member.wing}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{member.joinDate}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button 
                          onClick={() => openEditModal(member)}
                          className="text-blue-600 hover:text-blue-900 mr-4"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => openDeleteModal(member)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          
          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredMembers.length} of {members.length} members
          </div>
        </div>
        
        {/* Add Member Modal */}
        <AnimatePresence>
          {showAddModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowAddModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold">Add New Member</h3>
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-prosperity-blue focus:border-transparent"
                      placeholder="Enter full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Role
                    </label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-prosperity-blue focus:border-transparent"
                    >
                      <option value="Member">Member</option>
                      <option value="Coordinator">Coordinator</option>
                      <option value="Leader">Leader</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Wing
                    </label>
                    <select
                      value={formData.wing}
                      onChange={(e) => setFormData({ ...formData, wing: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-prosperity-blue focus:border-transparent"
                    >
                      <option value="Young Men">Young Men</option>
                      <option value="Women">Women</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Join Date
                    </label>
                    <input
                      type="date"
                      value={formData.joinDate}
                      onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-prosperity-blue focus:border-transparent"
                    />
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleAddMember}
                      disabled={!formData.name}
                      className="flex-1 bg-prosperity-blue text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Add Member
                    </button>
                    <button
                      onClick={() => {
                        setShowAddModal(false)
                        resetForm()
                      }}
                      className="flex-1 bg-gray-200 text-gray-700 px-4 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Edit Member Modal */}
        <AnimatePresence>
          {showEditModal && selectedMember && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowEditModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold">Edit Member</h3>
                  <button
                    onClick={() => setShowEditModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-prosperity-blue focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Role
                    </label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-prosperity-blue focus:border-transparent"
                    >
                      <option value="Member">Member</option>
                      <option value="Coordinator">Coordinator</option>
                      <option value="Leader">Leader</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Wing
                    </label>
                    <select
                      value={formData.wing}
                      onChange={(e) => setFormData({ ...formData, wing: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-prosperity-blue focus:border-transparent"
                    >
                      <option value="Young Men">Young Men</option>
                      <option value="Women">Women</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Join Date
                    </label>
                    <input
                      type="date"
                      value={formData.joinDate}
                      onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-prosperity-blue focus:border-transparent"
                    />
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleEditMember}
                      disabled={!formData.name}
                      className="flex-1 bg-prosperity-blue text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={() => {
                        setShowEditModal(false)
                        setSelectedMember(null)
                        resetForm()
                      }}
                      className="flex-1 bg-gray-200 text-gray-700 px-4 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {showDeleteModal && selectedMember && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowDeleteModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Trash2 className="w-8 h-8 text-red-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Delete Member</h3>
                  <p className="text-gray-600 mb-6">
                    Are you sure you want to delete <strong>{selectedMember.name}</strong>? This action cannot be undone.
                  </p>
                  
                  <div className="flex gap-3">
                    <button
                      onClick={handleDeleteMember}
                      className="flex-1 bg-red-500 text-white px-4 py-3 rounded-lg font-semibold hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => {
                        setShowDeleteModal(false)
                        setSelectedMember(null)
                      }}
                      className="flex-1 bg-gray-200 text-gray-700 px-4 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
