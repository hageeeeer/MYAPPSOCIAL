import {  createHashRouter, RouterProvider } from 'react-router-dom'
import Home from './features/home/Home'
import Profile from './features/Profile/Profile';
import { lazy, Suspense } from 'react';
import Feed from './features/Feed/Feed';
import Layout from './Componenets/Layout/Layout';
import ProtectedRoute from './Componenets/ui/ProtectedRoute';
import MainRouting from './Componenets/ui/MainRouting';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import PostDetails from './features/Postdetails/PostDetails';
import MyPosts from './features/MyPosts';
import Loading from './Componenets/Loading';

const Notification = lazy(() => import('./Notifications/Notification'));

const queryClient = new QueryClient()

const router = createHashRouter([
  {path:'/',element:  <MainRouting><Home/></MainRouting>},
  {
    element: <Layout />,
    children: [
      { path: '/feed', element:<ProtectedRoute><Feed></Feed>  </ProtectedRoute> },
      { path: '/profile/:id', element: <ProtectedRoute> <Profile></Profile> </ProtectedRoute>},
      { path: '/notifications', element: <ProtectedRoute> <Suspense fallback={<Loading></Loading>}><Notification></Notification></Suspense></ProtectedRoute> },
      { path: '/postdetails/:id', element: <ProtectedRoute> <PostDetails></PostDetails></ProtectedRoute> },
      { path: '/myposts', element: <ProtectedRoute> <MyPosts></MyPosts></ProtectedRoute> },
    ],
  },
  { path: '*', element: <h2>not found</h2> },
])

export default function App() {
  return <QueryClientProvider  client={queryClient}>
     <RouterProvider router={router}></RouterProvider>
  </QueryClientProvider>
}

