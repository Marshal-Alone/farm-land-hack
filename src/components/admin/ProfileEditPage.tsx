import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { toast } from 'sonner';
import API from '../../api';

type User = {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'renter' | 'admin';
  phone?: string;
  location?: string;
  joinDate?: string;
};

interface ProfileEditPageProps {
  user?: User;
  onNavigate: (path: string) => void;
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

export function ProfileEditPage({ user: propUser, onNavigate, onLogout }: ProfileEditPageProps) {
  const navigate = useNavigate();
  const user = propUser || dummyUser;

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone || '');
  const [location, setLocation] = useState(user.location || '');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // In a real application, you would make an API call here to update the user profile
      // await API.put(`/admin/users/${user.id}`, { name, email, phone, location });
      console.log('Saving profile for user:', user.id, { name, email, phone, location });
      toast.success('Profile updated successfully.');
      navigate('/profile'); // Go back to the profile view page
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <Card className="w-full max-w-2xl shadow-xl rounded-xl border border-gray-200">
        <CardHeader className="bg-gray-50 border-b border-gray-200 px-6 py-4 rounded-t-xl">
          <CardTitle className="text-2xl font-semibold text-gray-800">Edit Profile</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="name" className="text-sm font-medium text-gray-700">Name</Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 block w-full"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 block w-full"
                />
              </div>
              <div>
                <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone</Label>
                <Input
                  id="phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 block w-full"
                />
              </div>
              <div>
                <Label htmlFor="location" className="text-sm font-medium text-gray-700">Location</Label>
                <Input
                  id="location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1 block w-full"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-3 pt-6 border-t border-gray-100">
              <Button variant="outline" type="button" onClick={() => navigate('/profile')} className="px-6 py-2 text-base">
                Cancel
              </Button>
              <Button type="submit" className="px-6 py-2 text-base">
                Save Changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
