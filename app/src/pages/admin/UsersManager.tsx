import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const mockUsers = [
  { _id: '1', name: 'John Doe', email: 'john@biomedix.com', role: 'admin', isActive: true, lastLogin: '2024-01-30T10:00:00Z' },
  { _id: '2', name: 'Jane Smith', email: 'jane@biomedix.com', role: 'sales', isActive: true, lastLogin: '2024-01-29T15:30:00Z' },
  { _id: '3', name: 'Mike Johnson', email: 'mike@biomedix.com', role: 'editor', isActive: true, lastLogin: '2024-01-28T09:00:00Z' },
  { _id: '4', name: 'Sarah Williams', email: 'sarah@biomedix.com', role: 'sales', isActive: false, lastLogin: '2024-01-15T14:00:00Z' },
];

const getRoleColor = (role: string) => {
  const colors: Record<string, string> = {
    'admin': 'bg-purple-100 text-purple-700',
    'sales': 'bg-blue-100 text-blue-700',
    'editor': 'bg-green-100 text-green-700'
  };
  return colors[role] || 'bg-slate-100 text-slate-700';
};

export default function UsersManager() {
  const [users, setUsers] = useState(mockUsers);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser._id) {
      setUsers(users.map(u => u._id === editingUser._id ? editingUser : u));
    } else {
      setUsers([...users, { ...editingUser, _id: Date.now().toString(), lastLogin: null }]);
    }
    setIsDialogOpen(false);
    setEditingUser(null);
  };

  const handleDelete = (id: string) => {
    setUsers(users.filter(u => u._id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Users</h1>
          <p className="text-slate-500">Manage team members and permissions</p>
        </div>
        <Button 
          onClick={() => {
            setEditingUser({ name: '', email: '', role: 'sales', isActive: true });
            setIsDialogOpen(true);
          }}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: '12', color: 'blue' },
          { label: 'Admins', value: '2', color: 'purple' },
          { label: 'Sales Team', value: '6', color: 'green' },
          { label: 'Editors', value: '4', color: 'orange' }
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
            <p className="text-slate-500 text-sm">{stat.label}</p>
            <p className={`text-2xl font-bold text-${stat.color}-600`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Users Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">User</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Role</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Last Login</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{user.name}</p>
                        <p className="text-sm text-slate-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${user.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Never'}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setEditingUser(user);
                          setIsDialogOpen(true);
                        }}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-red-600"
                        onClick={() => handleDelete(user._id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingUser?._id ? 'Edit User' : 'Add User'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4 mt-4">
            <div>
              <Label>Name</Label>
              <Input
                value={editingUser?.name || ''}
                onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                required
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={editingUser?.email || ''}
                onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                required
              />
            </div>
            <div>
              <Label>Role</Label>
              <Select 
                value={editingUser?.role} 
                onValueChange={(role) => setEditingUser({ ...editingUser, role })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="sales">Sales</SelectItem>
                  <SelectItem value="editor">Editor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {!editingUser?._id && (
              <div>
                <Label>Password</Label>
                <Input type="password" placeholder="Set password" />
              </div>
            )}
            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                checked={editingUser?.isActive}
                onChange={(e) => setEditingUser({ ...editingUser, isActive: e.target.checked })}
                className="rounded"
              />
              <Label>Active</Label>
            </div>
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
              Save User
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
