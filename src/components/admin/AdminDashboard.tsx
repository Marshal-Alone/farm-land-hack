import React, { useState, useEffect } from 'react';
import API from '../../api';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Skeleton } from '../ui/skeleton'; // Import Skeleton for loading state
import { 
  ArrowLeft,
  Users,
  Package,
  TrendingUp,
  DollarSign,
  CheckCircle,
  XCircle,
  MoreVertical,
  AlertTriangle,
  Calendar,
  MapPin,
  Star
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '../ui/dropdown-menu';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

type User = {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'renter' | 'admin';
  phone?: string;
  location?: string;
  joinDate?: string;
};

// Type for recent users fetched from the API
type RecentUser = {
  _id: string; // MongoDB's default ID field
  name: string;
  email: string;
  role: 'owner' | 'renter' | 'admin';
  createdAt: string; // Date string from MongoDB
};

interface AdminDashboardProps {
  user: User;
  onNavigate: (page: string) => void;
  handleLogout: () => void;
}

type Stats = {
  users: number;
  listings: number;
  activeBookings: number;
  totalRevenue: number;
};

// Mock data for other sections, not recent users
const mockListings = [
  {
    id: '1',
    title: 'John Deere 5310 Tractor',
    owner: 'Suresh Patil',
    category: 'machines',
    price: 1500,
    status: 'active',
    dateAdded: '2024-01-18',
    bookings: 5,
    rating: 4.8,
    flagged: false
  },
  {
    id: '2',
    title: 'Suspicious Cheap Harvester',
    owner: 'Unknown User',
    category: 'machines',
    price: 100,
    status: 'pending',
    dateAdded: '2024-01-22',
    bookings: 0,
    rating: 0,
    flagged: true
  }
];

const mockBookings = [
  {
    id: '1',
    listing: 'John Deere 5310 Tractor',
    renter: 'Ramesh Kumar',
    owner: 'Suresh Patil',
    startDate: '2024-01-25',
    endDate: '2024-01-27',
    status: 'confirmed',
    amount: 4500,
    commission: 450
  },
  {
    id: '2',
    listing: 'Rotary Tiller Set',
    renter: 'Raj Patel',
    owner: 'Amit Sharma',
    startDate: '2024-01-28',
    endDate: '2024-01-30',
    status: 'disputed',
    amount: 2400,
    commission: 240
  }
];

export function AdminDashboard({ user, onNavigate, handleLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentUsers, setRecentUsers] = useState<RecentUser[]>([]);
  const [isLoading, setIsLoading] = useState(true); // Loading state
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      try {
        const statsData = await API.get('/admin/analytics');
        setStats(statsData.data);

        const recentUsersData = await API.get('/admin/recent-users');
        setRecentUsers(recentUsersData.data);

      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // If API call fails, recentUsers will remain empty, which is handled in rendering
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const handleApproveUser = (userId: string) => {
    console.log('Approving user:', userId);
  };

  const handleSuspendUser = (userId: string) => {
    console.log('Suspending user:', userId);
  };

  const handleApproveListing = (listingId: string) => {
    console.log('Approving listing:', listingId);
  };

  const handleRejectListing = (listingId: string) => {
    console.log('Rejecting listing:', listingId);
  };

  const handleProfileClick = () => {
    navigate('/profile');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={() => navigate('/home')} className="text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Button>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          </div>

          <div className="flex items-center space-x-3">
            <Badge variant="secondary" className="text-base px-3 py-1">Admin</Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <motion.div
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 cursor-pointer p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="bg-blue-500 text-white">{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium text-gray-800">{user.name}</span>
                </motion.div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 shadow-lg rounded-md">
                <DropdownMenuItem onClick={handleProfileClick} className="cursor-pointer hover:bg-gray-50">
                  Profile
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer hover:bg-red-50 text-red-600">
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-10">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-5 h-12 bg-white rounded-lg shadow-sm p-1">
            <TabsTrigger value="overview" className="text-base font-medium data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=active]:shadow-md rounded-md transition-all">Overview</TabsTrigger>
            <TabsTrigger value="users" className="text-base font-medium data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=active]:shadow-md rounded-md transition-all">Users</TabsTrigger>
            <TabsTrigger value="listings" className="text-base font-medium data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=active]:shadow-md rounded-md transition-all">Listings</TabsTrigger>
            <TabsTrigger value="bookings" className="text-base font-medium data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=active]:shadow-md rounded-md transition-all">Bookings</TabsTrigger>
            <TabsTrigger value="reports" className="text-base font-medium data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=active]:shadow-md rounded-md transition-all">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <CardTitle className="text-lg font-semibold text-gray-700">Total Users</CardTitle>
                  <Users className="h-6 w-6 text-blue-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-gray-900">{stats ? stats.users.toLocaleString() : '...'}</div>
                </CardContent>
              </Card>

              <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <CardTitle className="text-lg font-semibold text-gray-700">Active Listings</CardTitle>
                  <Package className="h-6 w-6 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-gray-900">{stats ? stats.listings.toLocaleString() : '...'}</div>
                </CardContent>
              </Card>

              <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <CardTitle className="text-lg font-semibold text-gray-700">Active Bookings</CardTitle>
                  <Calendar className="h-6 w-6 text-purple-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-gray-900">{stats ? stats.activeBookings.toLocaleString() : '...'}</div>
                </CardContent>
              </Card>

              <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <CardTitle className="text-lg font-semibold text-gray-700">Total Revenue</CardTitle>
                  <DollarSign className="h-6 w-6 text-yellow-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-gray-900">₹{stats ? stats.totalRevenue.toLocaleString() : '...'}</div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="shadow-lg rounded-xl border border-gray-200">
                <CardHeader className="bg-gray-50 border-b border-gray-200 px-6 py-4 rounded-t-xl">
                  <CardTitle className="text-xl font-semibold text-gray-800">Recent User Registrations</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  {isLoading ? (
                    <div className="space-y-4">
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                  ) : recentUsers.length > 0 ? (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Role</TableHead>
                          <TableHead>Registered On</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {recentUsers.map((user) => (
                          <TableRow key={user._id}>
                            <TableCell className="font-medium">{user.name}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell className="capitalize">{user.role}</TableCell>
                            <TableCell>{formatDate(user.createdAt)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  ) : (
                    <div className="text-center py-8 text-gray-500 text-lg">
                      No recent registrations.
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="shadow-lg rounded-xl border border-gray-200">
                <CardHeader className="bg-gray-50 border-b border-gray-200 px-6 py-4 rounded-t-xl">
                  <CardTitle className="text-xl font-semibold text-gray-800">Flagged Content</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-5">
                    {mockListings.filter(listing => listing.flagged).map((listing) => (
                      <div key={listing.id} className="flex items-center justify-between pb-3 border-b border-gray-100 last:border-b-0 last:pb-0">
                        <div className="flex items-center space-x-4">
                          <AlertTriangle className="h-6 w-6 text-red-500" />
                          <div>
                            <p className="font-medium text-gray-800">{listing.title}</p>
                            <p className="text-sm text-gray-500">by {listing.owner}</p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline" className="text-sm">Review</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-gray-900">User Management</h2>
              <Button className="px-6 py-2 text-base">Export Users</Button>
            </div>

            <Card className="shadow-lg rounded-xl border border-gray-200">
              <Table>
                <TableHeader className="bg-gray-50">
                  <TableRow>
                    <TableHead className="text-gray-600 font-semibold">User</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Location</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Join Date</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Listings</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Bookings</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Status</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <div className="text-center py-8 text-gray-500 text-lg">
                    User management features will be implemented here.
                  </div>
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="listings" className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-gray-900">Listing Management</h2>
              <Button className="px-6 py-2 text-base">Export Listings</Button>
            </div>

            <Card className="shadow-lg rounded-xl border border-gray-200">
              <Table>
                <TableHeader className="bg-gray-50">
                  <TableRow>
                    <TableHead className="text-gray-600 font-semibold">Listing</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Owner</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Category</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Price</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Status</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Bookings</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Rating</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockListings.map((listing) => (
                    <TableRow key={listing.id} className="hover:bg-gray-50 transition-colors">
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          {listing.flagged && <AlertTriangle className="h-5 w-5 text-red-500" />}
                          <div>
                            <p className="font-medium text-gray-800">{listing.title}</p>
                            <p className="text-sm text-gray-500">Added {listing.dateAdded}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-700">{listing.owner}</TableCell>
                      <TableCell className="capitalize text-gray-700">{listing.category}</TableCell>
                      <TableCell className="text-gray-700">₹{listing.price}/day</TableCell>
                      <TableCell>
                        <Badge variant={
                          listing.status === 'active' ? 'default' :
                          listing.status === 'pending' ? 'secondary' : 'destructive'
                        } className="text-sm px-3 py-1">
                          {listing.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-700">{listing.bookings}</TableCell>
                      <TableCell>
                        {listing.rating > 0 ? (
                          <div className="flex items-center space-x-1 text-gray-700">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>{listing.rating}</span>
                          </div>
                        ) : (
                          <span className="text-gray-500">No reviews</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="hover:bg-gray-100">
                              <MoreVertical className="h-5 w-5 text-gray-500" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="shadow-lg rounded-md">
                            <DropdownMenuItem onClick={() => handleApproveListing(listing.id)} className="cursor-pointer hover:bg-green-50 text-green-700">
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Approve
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleRejectListing(listing.id)} className="cursor-pointer hover:bg-red-50 text-red-700">
                              <XCircle className="mr-2 h-4 w-4" />
                              Reject
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-gray-900">Booking Management</h2>
              <Button className="px-6 py-2 text-base">Export Bookings</Button>
            </div>

            <Card className="shadow-lg rounded-xl border border-gray-200">
              <Table>
                <TableHeader className="bg-gray-50">
                  <TableRow>
                    <TableHead className="text-gray-600 font-semibold">Listing</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Renter</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Owner</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Dates</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Amount</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Commission</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Status</TableHead>
                    <TableHead className="text-gray-600 font-semibold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockBookings.map((booking) => (
                    <TableRow key={booking.id} className="hover:bg-gray-50 transition-colors">
                      <TableCell className="text-gray-700">{booking.listing}</TableCell>
                      <TableCell className="text-gray-700">{booking.renter}</TableCell>
                      <TableCell className="text-gray-700">{booking.owner}</TableCell>
                      <TableCell>
                        <div className="text-sm text-gray-700">
                          <p className="font-medium">{booking.startDate}</p>
                          <p className="text-gray-500">to {booking.endDate}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-700">₹{booking.amount.toLocaleString()}</TableCell>
                      <TableCell className="text-gray-700">₹{booking.commission.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant={
                          booking.status === 'confirmed' ? 'default' :
                          booking.status === 'disputed' ? 'destructive' : 'secondary'
                        } className="text-sm px-3 py-1">
                          {booking.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm" className="text-sm">
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900">Reports & Analytics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="shadow-lg rounded-xl border border-gray-200">
                <CardHeader className="bg-gray-50 border-b border-gray-200 px-6 py-4 rounded-t-xl">
                  <CardTitle className="text-xl font-semibold text-gray-800">Platform Growth</CardTitle>
                  <CardDescription className="text-gray-500">User and listing growth over time</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="text-center py-8 text-gray-500 text-lg">
                    Chart placeholder - Growth analytics would be displayed here
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg rounded-xl border border-gray-200">
                <CardHeader className="bg-gray-50 border-b border-gray-200 px-6 py-4 rounded-t-xl">
                  <CardTitle className="text-xl font-semibold text-gray-800">Revenue Analytics</CardTitle>
                  <CardDescription className="text-gray-500">Commission and transaction data</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="text-center py-8 text-gray-500 text-lg">
                    Chart placeholder - Revenue analytics would be displayed here
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg rounded-xl border border-gray-200">
                <CardHeader className="bg-gray-50 border-b border-gray-200 px-6 py-4 rounded-t-xl">
                  <CardTitle className="text-xl font-semibold text-gray-800">Popular Categories</CardTitle>
                  <CardDescription className="text-gray-500">Most rented equipment types</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-lg text-gray-700">
                      <span>Tractors</span>
                      <span className="text-gray-500 font-medium">45%</span>
                    </div>
                    <div className="flex justify-between items-center text-lg text-gray-700">
                      <span>Tools</span>
                      <span className="text-gray-500 font-medium">32%</span>
                    </div>
                    <div className="flex justify-between items-center text-lg text-gray-700">
                      <span>Land</span>
                      <span className="text-gray-500 font-medium">23%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg rounded-xl border border-gray-200">
                <CardHeader className="bg-gray-50 border-b border-gray-200 px-6 py-4 rounded-t-xl">
                  <CardTitle className="text-xl font-semibold text-gray-800">Top Locations</CardTitle>
                  <CardDescription className="text-gray-500">Most active districts</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-lg text-gray-700">
                      <span>Pune</span>
                      <span className="text-gray-500 font-medium">156 listings</span>
                    </div>
                    <div className="flex justify-between items-center text-lg text-gray-700">
                      <span>Mumbai</span>
                      <span className="text-gray-500 font-medium">89 listings</span>
                    </div>
                    <div className="flex justify-between items-center text-lg text-gray-700">
                      <span>Nashik</span>
                      <span className="text-gray-500 font-medium">67 listings</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
