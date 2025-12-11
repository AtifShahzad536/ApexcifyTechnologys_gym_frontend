import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ClassSchedule from './pages/ClassSchedule';
import TrainerList from './pages/TrainerList';
import Subscription from './pages/Subscription';
import CreatePlan from './pages/CreatePlan';
import Attendance from './pages/Attendance';
import Profile from './pages/Profile';
import MyPlan from './pages/MyPlan';
import Success from './pages/Success';
import TrainerProfile from './pages/TrainerProfile';
import MemberList from './pages/MemberList';
import Messages from './pages/Messages';
import Nutrition from './pages/Nutrition';
import AdminUsers from './pages/AdminUsers';
import AdminUserAttendance from './pages/AdminUserAttendance';
import AdminUserDiet from './pages/AdminUserDiet';

function App() {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                <Route path="/dashboard" element={
                    <PrivateRoute>
                        <Dashboard />
                    </PrivateRoute>
                } />

                <Route path="/classes" element={
                    <PrivateRoute>
                        <ClassSchedule />
                    </PrivateRoute>
                } />

                <Route path="/trainers" element={
                    <PrivateRoute>
                        <TrainerList />
                    </PrivateRoute>
                } />

                <Route path="/trainers/:id" element={
                    <PrivateRoute>
                        <TrainerProfile />
                    </PrivateRoute>
                } />

                <Route path="/members" element={
                    <PrivateRoute>
                        <MemberList />
                    </PrivateRoute>
                } />

                <Route path="/subscription" element={
                    <PrivateRoute>
                        <Subscription />
                    </PrivateRoute>
                } />

                <Route path="/create-plan" element={
                    <PrivateRoute>
                        <CreatePlan />
                    </PrivateRoute>
                } />

                <Route path="/messages" element={
                    <PrivateRoute>
                        <Messages />
                    </PrivateRoute>
                } />

                <Route path="/attendance" element={
                    <PrivateRoute>
                        <Attendance />
                    </PrivateRoute>
                } />

                <Route path="/profile" element={
                    <PrivateRoute>
                        <Profile />
                    </PrivateRoute>
                } />

                <Route path="/my-plan" element={
                    <PrivateRoute>
                        <MyPlan />
                    </PrivateRoute>
                } />

                <Route path="/nutrition" element={
                    <PrivateRoute>
                        <Nutrition />
                    </PrivateRoute>
                } />

                <Route path="/success" element={
                    <PrivateRoute>
                        <Success />
                    </PrivateRoute>
                } />

                <Route path="/admin/users" element={
                    <PrivateRoute>
                        <AdminUsers />
                    </PrivateRoute>
                } />

                <Route path="/admin/users/:id/attendance" element={
                    <PrivateRoute>
                        <AdminUserAttendance />
                    </PrivateRoute>
                } />

                <Route path="/admin/users/:id/diet" element={
                    <PrivateRoute>
                        <AdminUserDiet />
                    </PrivateRoute>
                } />

                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </Layout>
    );
}

export default App;
