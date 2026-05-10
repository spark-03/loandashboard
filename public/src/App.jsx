import ExistingCustomers from './pages/ExistingCustomers'

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation
} from 'react-router-dom'

import {
  Home,
  PlusCircle,
  Search,
  Users,
  Wallet,
  UserRound
} from 'lucide-react'

import DashboardPage from './pages/DashboardPage'
import AddCustomerPage from './pages/AddCustomerPage'
import CollectionsPage from './pages/CollectionsPage'
import SearchPage from './pages/SearchPage'
import GroupsPage from './pages/GroupsPage'

function BottomNav() {

  const location = useLocation()

  const navItems = [
    {
      path:'/',
      icon:<Home size={22} />,
      label:'Home'
    },
    {
      path:'/add',
      icon:<PlusCircle size={22} />,
      label:'Add'
    },
    {
      path:'/existing',
      icon:<UserRound size={22} />,
      label:'Existing'
    },
    {
      path:'/collections',
      icon:<Wallet size={22} />,
      label:'Collections'
    },
    {
      path:'/search',
      icon:<Search size={22} />,
      label:'Search'
    },
    {
      path:'/groups',
      icon:<Users size={22} />,
      label:'Groups'
    }
  ]

  return (

    <div className="
      fixed
      bottom-0
      left-0
      right-0
      bg-white
      border-t
      flex
      justify-around
      py-3
      shadow-lg
      overflow-x-auto
    ">

      {

        navItems.map(item=>(

          <Link
            key={item.path}
            to={item.path}
            className={`
              flex
              flex-col
              items-center
              text-xs
              no-underline
              min-w-[70px]
              ${
                location.pathname === item.path
                ? 'text-blue-600'
                : 'text-gray-500'
              }
            `}
          >

            {item.icon}

            <span className="mt-1">
              {item.label}
            </span>

          </Link>

        ))

      }

    </div>

  )
}

export default function App() {

  return (

    <BrowserRouter>

      <div className="
        min-h-screen
        bg-gray-100
        pb-24
      ">

        <div className="
          max-w-2xl
          mx-auto
          p-4
        ">

          <div className="
            bg-white
            rounded-2xl
            p-5
            shadow
            mb-5
          ">

            <h1 className="
              text-3xl
              font-bold
              text-center
              text-gray-800
            ">
              Loan Tracker
            </h1>

          </div>

          <Routes>

            <Route
              path="/"
              element={<DashboardPage />}
            />

            <Route
              path="/add"
              element={<AddCustomerPage />}
            />

            <Route
              path="/existing"
              element={<ExistingCustomers />}
            />

            <Route
              path="/collections"
              element={<CollectionsPage />}
            />

            <Route
              path="/search"
              element={<SearchPage />}
            />

            <Route
              path="/groups"
              element={<GroupsPage />}
            />

          </Routes>

        </div>

        <BottomNav />

      </div>

    </BrowserRouter>
  )
}