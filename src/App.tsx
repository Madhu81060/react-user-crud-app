import { useState, useEffect } from 'react';
import { User } from './types/user';
import { userService } from './services/userService';
import { UserForm } from './components/UserForm';
import { UserList } from './components/UserList';
import { Notification } from './components/Notification';
import { Plus, RefreshCw, Users as UsersIcon } from 'lucide-react';

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingUserId, setDeletingUserId] = useState<string | null>(null);
  const [notification, setNotification] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const data = await userService.getAll();
      setUsers(data);
    } catch (error) {
      setNotification({
        message: error instanceof Error ? error.message : 'Failed to fetch users',
        type: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreate = () => {
    setEditingUser(null);
    setIsFormOpen(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  const handleSubmit = async (userData: Omit<User, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      setIsSaving(true);

      if (editingUser && editingUser.id) {
        await userService.update(editingUser.id, userData);
        setNotification({
          message: 'User updated successfully!',
          type: 'success',
        });
      } else {
        await userService.create(userData);
        setNotification({
          message: 'User created successfully!',
          type: 'success',
        });
      }

      setIsFormOpen(false);
      setEditingUser(null);
      await fetchUsers();
    } catch (error) {
      setNotification({
        message: error instanceof Error ? error.message : 'Operation failed',
        type: 'error',
      });
    } finally {
      setIsSaving(false);
    }
  };

  // ✅ UPDATED DELETE (no browser popup)
  const handleDelete = async (id: string) => {
    try {
      setDeletingUserId(id);

      await userService.delete(id);

      setNotification({
        message: 'User deleted successfully!',
        type: 'success',
      });

      await fetchUsers();
    } catch (error) {
      setNotification({
        message: error instanceof Error ? error.message : 'Failed to delete user',
        type: 'error',
      });
    } finally {
      setDeletingUserId(null);
    }
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingUser(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white p-8">
            <div className="flex items-center gap-4">
              <div className="bg-white bg-opacity-20 rounded-full p-4">
                <UsersIcon size={40} />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">User Management System</h1>
                <p className="text-blue-100 text-lg">
                  Manage your users with ease - Create, Read, Update, Delete
                </p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800">
                All Users
                <span className="ml-3 text-lg font-normal text-gray-500">
                  ({users.length} {users.length === 1 ? 'user' : 'users'})
                </span>
              </h2>

              <div className="flex gap-3">
                <button
                  onClick={fetchUsers}
                  disabled={isLoading}
                  className="flex items-center gap-2 bg-gray-200 px-4 py-2.5 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                >
                  <RefreshCw size={20} className={isLoading ? 'animate-spin' : ''} />
                  Refresh
                </button>

                <button
                  onClick={handleCreate}
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
                >
                  <Plus size={20} />
                  Create New User
                </button>
              </div>
            </div>

            {isLoading ? (
              <div className="flex flex-col items-center py-16">
                <RefreshCw size={48} className="text-blue-600 animate-spin mb-4" />
                <p className="text-gray-600 text-lg">Loading users...</p>
              </div>
            ) : (
              <UserList
                users={users}
                onEdit={handleEdit}
                onDelete={handleDelete}
                deletingUserId={deletingUserId}
              />
            )}
          </div>
        </div>
      </div>

      {isFormOpen && (
        <UserForm
          user={editingUser}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={isSaving}
        />
      )}

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
}

export default App;
