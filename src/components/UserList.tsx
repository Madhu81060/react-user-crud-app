import { User } from '../types/user';
import { UserCard } from './UserCard';
import { Users } from 'lucide-react';

interface UserListProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: string) => void;
  deletingUserId: string | null;
}

export const UserList = ({ users, onEdit, onDelete, deletingUserId }: UserListProps) => {
  if (users.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 mb-6">
          <Users size={48} className="text-gray-400" />
        </div>
        <h3 className="text-2xl font-bold text-gray-700 mb-2">No Users Yet</h3>
        <p className="text-gray-500 text-lg">
          Click the "Create New User" button to add your first user!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          onEdit={onEdit}
          onDelete={onDelete}
          isDeleting={deletingUserId === user.id}
        />
      ))}
    </div>
  );
};
