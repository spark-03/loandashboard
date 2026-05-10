import { useState } from 'react'

import { useNavigate } from 'react-router-dom'

import {
  Search,
  Phone,
  User
} from 'lucide-react'

import { supabase } from '../services/supabase'

export default function ExistingCustomers() {

  const navigate = useNavigate()

  const [search, setSearch] =
    useState('')

  const [results, setResults] =
    useState([])

  async function handleSearch(value){

    setSearch(value)

    if(value.trim() === ''){
      setResults([])
      return
    }

    const { data, error } = await supabase
      .from('customers')
      .select('*')

    if(error){
      console.log(error)
      return
    }

    const filtered = data.filter(customer => {

      const nameMatch =
        customer.lady_name
          ?.toLowerCase()
          .includes(
            value.toLowerCase()
          )

      const tokenMatch =
        String(customer.token)
          .includes(value)

      return nameMatch || tokenMatch

    })

    setResults(filtered)
  }

  return (

    <div className="
      bg-white
      rounded-3xl
      p-6
      shadow-sm
      border
      border-gray-100
    ">

      <div className="
        flex
        items-center
        gap-3
        mb-6
      ">

        <div className="
          bg-blue-100
          text-blue-600
          p-3
          rounded-2xl
        ">

          <User size={24} />

        </div>

        <div>

          <h2 className="
            text-2xl
            font-bold
            text-gray-800
          ">
            Existing Customers
          </h2>

          <p className="
            text-gray-500
            text-sm
          ">
            Search old customers
          </p>

        </div>

      </div>

      {/* SEARCH */}

      <div className="relative">

        <input
          placeholder="Search by name or token..."
          value={search}
          onChange={(e)=>
            handleSearch(e.target.value)
          }
          className="
            w-full
            border
            border-gray-200
            rounded-2xl
            px-4
            py-4
            outline-none
            focus:ring-2
            focus:ring-blue-500
          "
        />

      </div>

      {/* RESULTS */}

      <div className="
        mt-6
        space-y-4
      ">

        {

          results.map(customer=>(

            <div
              key={customer.id}
              className="
                border
                border-gray-100
                rounded-2xl
                p-5
              "
            >

              <div className="
                flex
                justify-between
                items-start
                gap-4
                flex-wrap
              ">

                <div>

                  <h3 className="
                    text-lg
                    font-semibold
                    text-gray-800
                  ">
                    {customer.lady_name}
                  </h3>

                  <p className="
                    text-sm
                    text-gray-500
                    mt-1
                  ">
                    Token:
                    {customer.token}
                  </p>

                  <div className="
                    flex
                    items-center
                    gap-2
                    text-sm
                    text-gray-500
                    mt-1
                  ">

                    <Phone size={14} />

                    {customer.phone}

                  </div>

                </div>

                <button
                  onClick={()=>
                    navigate('/add', {
                      state:{
                        customer
                      }
                    })
                  }
                  className="
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    px-4
                    py-2
                    rounded-xl
                    text-sm
                    font-medium
                  "
                >
                  Create New Loan
                </button>

              </div>

            </div>

          ))

        }

      </div>

    </div>
  )
}