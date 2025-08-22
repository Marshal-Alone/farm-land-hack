import React, { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../ui/alert-dialog';
import { toast } from 'sonner'; // Import toast directly from sonner
import API from '../../api'; // Assuming API for delete call

type User = {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'renter' | 'admin';
  phone?: string;
  location?: string;
  joinDate?: string;
};

interface AdminProfilePageProps {
  user?: User; // Make user optional to allow for fallback
  onLogout: () => void;
}

const dummyUser: User = {
  id: 'dummy-admin-123',
  name: 'Dummy Admin',
  email: 'dummy.admin@example.com',
  role: 'admin',
  phone: '9876543210',
  location: 'Mumbai, Maharashtra',
  joinDate: '2023-01-01',
};

export function AdminProfilePage({ user: propUser, onLogout }: AdminProfilePageProps) {
  const navigate = useNavigate();
  const user = propUser || dummyUser; // Use propUser if available, otherwise dummyUser
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const handleEditProfile = () => {
    navigate('/profile/edit'); // Navigate to an edit profile page
  };

  const handleDeleteAccount = async () => {
    try {
      // In a real application, you would make an API call here
      // await API.delete(`/admin/users/${user.id}`);
      console.log('Deleting user account:', user.id);
      toast.success('Account deleted successfully.');
      onLogout(); // Log out the user after deletion
    } catch (error) {
      console.error('Error deleting account:', error);
      toast.error('Failed to delete account.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="flex flex-col items-center space-y-5 mb-10 p-6 bg-white rounded-xl shadow-md">
        <Avatar className="h-32 w-32 border-4 border-blue-500 shadow-lg">
          <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`} alt={user.name} />
          <AvatarFallback className="text-5xl font-semibold text-blue-700 bg-blue-100">{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex items-center space-x-3">
          <h1 className="text-4xl font-extrabold text-gray-900">{user.name}</h1>
          {user.role === 'admin' && <Badge variant="secondary" className="text-base px-3 py-1">Admin</Badge>}
        </div>
      </div>

      <Card className="w-full max-w-2xl shadow-xl rounded-xl border border-gray-200">
        <CardHeader className="bg-gray-50 border-b border-gray-200 px-6 py-4 rounded-t-xl">
          <CardTitle className="text-2xl font-semibold text-gray-800">Profile Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6">
            <div>
              <p className="text-sm font-medium text-gray-500">Email</p>
              <p className="text-lg font-semibold text-gray-800">{user.email}</p>
            </div>
            {user.phone && (
              <div>
                <p className="text-sm font-medium text-gray-500">Phone</p>
                <p className="text-lg font-semibold text-gray-800">{user.phone}</p>
              </div>
            )}
            {user.location && (
              <div>
                <p className="text-sm font-medium text-gray-500">Location</p>
                <p className="text-lg font-semibold text-gray-800">{user.location}</p>
              </div>
            )}
            {user.joinDate && (
              <div>
                <p className="text-sm font-medium text-gray-500">Joined Date</p>
                <p className="text-lg font-semibold text-gray-800">{user.joinDate}</p>
              </div>
            )}
          </div>
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-100">
            <Button variant="outline" onClick={handleEditProfile} className="px-6 py-2 text-base">
              Edit Profile
            </Button>
            <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="px-6 py-2 text-base">
                  Delete Account
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your account
                    and remove your data from our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDeleteAccount} className="bg-red-600 hover:bg-red-700">
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>

      <Button className="mt-10 px-8 py-3 text-lg" onClick={() => navigate(-1)}>
        Go Back
      </Button>
    </div>
  );
}
