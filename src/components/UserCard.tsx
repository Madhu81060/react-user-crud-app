import { User } from '../types/user';
import { Edit2, Trash2, Mail, Phone, User as UserIcon } from 'lucide-react';

interface UserCardProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (id: string) => void;
  isDeleting: boolean;
}

export const UserCard = ({ user, onEdit, onDelete, isDeleting }: UserCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-blue-400 group">
      <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-2"></div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-full p-3 text-white">
              <UserIcon size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                {user.first_name} {user.last_name}
              </h3>
              <p className="text-sm text-gray-500">User ID: {user.id?.slice(0, 8)}...</p>
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3 text-gray-700">
            <div className="bg-blue-100 rounded-lg p-2">
              <Mail size={18} className="text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Email</p>
              <p className="text-sm font-medium break-all">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <div className="bg-green-100 rounded-lg p-2">
              <Phone size={18} className="text-green-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Phone</p>
              <p className="text-sm font-medium">{user.phone_number}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={() => onEdit(user)}
            disabled={isDeleting}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2.5 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
          >
            <Edit2 size={18} />
            Edit
          </button>
          <button
            onClick={() => user.id && onDelete(user.id)}
            disabled={isDeleting}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white py-2.5 rounded-lg font-semibold hover:from-red-600 hover:to-red-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
          >
            <Trash2 size={18} />
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};
