import { useState } from 'react'

import {
  Search,
  Phone,
  IndianRupee,
  CalendarDays,
  Pencil,
  RefreshCcw
} from 'lucide-react'

import { supabase } from '../services/supabase'

export default function SearchCustomer() {

  const [search, setSearch] =
    useState('')

  const [results, setResults] =
    useState([])

  const [customer, setCustomer] =
    useState(null)

  const [editing, setEditing] =
    useState(false)

  const [editForm, setEditForm] =
    useState({})

  const [paymentDates, setPaymentDates] =
    useState({})

  async function handleSearch(value) {

    setSearch(value)

    if(value.trim() === ''){
      setResults([])
      return
    }

    try {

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

    } catch(err){

      console.log(err)

    }
  }

  async function selectCustomer(cust){

    setCustomer(cust)

    setEditForm(cust)

    setResults([])

    setSearch(
      `${cust.lady_name} (${cust.token})`
    )
  }

  async function saveChanges(){

    const { error } = await supabase
      .from('customers')
      .update({
        lady_name: editForm.lady_name,
        husband_name: editForm.husband_name,
        phone: editForm.phone,
        amount: editForm.amount,
        issue_date: editForm.issue_date
      })
      .eq('id', customer.id)

    if(error){
      alert(error.message)
      return
    }

    alert('Customer Updated')

    setCustomer(editForm)

    setEditing(false)
  }

  async function markPaid(
    index,
    selectedDate
  ) {

    const updatedPayments =
      [...customer.payments]

    updatedPayments[index] = {
      ...updatedPayments[index],
      paid:true,
      paidDate:
        selectedDate ||
        new Date()
          .toISOString()
          .split('T')[0]
    }

    const allPaid =
      updatedPayments.every(
        p => p.paid
      )

    const newStatus =
      allPaid
        ? 'COMPLETED'
        : 'ACTIVE'

    const { error } = await supabase
      .from('customers')
      .update({
        payments: updatedPayments,
        status:newStatus
      })
      .eq('id', customer.id)

    if(error){
      alert(error.message)
      return
    }

    alert('Installment Updated')

    setCustomer({
      ...customer,
      payments: updatedPayments,
      status:newStatus
    })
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

      {/* HEADER */}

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

          <Search size={24} />

        </div>

        <div>

          <h2 className="
            text-2xl
            font-bold
            text-gray-800
          ">
            Search Customer
          </h2>

          <p className="
            text-gray-500
            text-sm
          ">
            Search by token or name
          </p>

        </div>

      </div>

      {/* SEARCH */}

      <div className="relative">

        <input
          placeholder="Search customer..."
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

        {

          results.length > 0 && (

            <div className="
              absolute
              top-16
              left-0
              right-0
              bg-white
              border
              border-gray-100
              rounded-2xl
              shadow-lg
              z-50
              overflow-hidden
            ">

              {

                results.map(cust=>(

                  <div
                    key={cust.id}
                    onClick={()=>
                      selectCustomer(cust)
                    }
                    className="
                      p-4
                      hover:bg-gray-50
                      cursor-pointer
                      border-b
                      last:border-none
                    "
                  >

                    <p className="
                      font-medium
                      text-gray-800
                    ">
                      {cust.lady_name}
                    </p>

                    <p className="
                      text-sm
                      text-gray-500
                    ">
                      Token:
                      {cust.token}
                    </p>

                  </div>

                ))

              }

            </div>

          )

        }

      </div>

      {

        customer && (

          <div className="
            mt-6
            space-y-5
          ">

            {/* PROFILE */}

            <div className="
              bg-gray-50
              rounded-3xl
              p-5
            ">

              <div className="
                flex
                justify-between
                items-start
              ">

                <div>

                  {

                    editing ? (

                      <input
                        value={editForm.lady_name}
                        onChange={(e)=>
                          setEditForm({
                            ...editForm,
                            lady_name:e.target.value
                          })
                        }
                        className="
                          border
                          rounded-xl
                          px-3
                          py-2
                          text-xl
                          font-bold
                        "
                      />

                    ) : (

                      <h3 className="
                        text-2xl
                        font-bold
                        text-gray-800
                      ">
                        {customer.lady_name}
                      </h3>

                    )

                  }

                  <p className="
                    text-gray-500
                    mt-1
                  ">
                    Token:
                    {customer.token}
                  </p>

                </div>

                <div className={`
                  px-4
                  py-2
                  rounded-full
                  text-sm
                  font-medium
                  ${
                    customer.status === 'ACTIVE'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-green-100 text-green-700'
                  }
                `}>

                  {customer.status}

                </div>

              </div>

              {/* BUTTONS */}

              <div className="
                flex
                gap-3
                mt-5
                flex-wrap
              ">

                {

                  !editing ? (

                    <button
                      onClick={()=>
                        setEditing(true)
                      }
                      className="
                        flex
                        items-center
                        gap-2
                        bg-blue-600
                        text-white
                        px-5
                        py-2
                        rounded-xl
                      "
                    >

                      <Pencil size={16} />

                      Edit Details

                    </button>

                  ) : (

                    <button
                      onClick={saveChanges}
                      className="
                        bg-green-600
                        text-white
                        px-5
                        py-2
                        rounded-xl
                      "
                    >
                      Save Changes
                    </button>

                  )

                }

                <button
                  onClick={()=>
                    window.location.reload()
                  }
                  className="
                    flex
                    items-center
                    gap-2
                    bg-gray-700
                    hover:bg-gray-800
                    text-white
                    px-4
                    py-2
                    rounded-xl
                    text-sm
                    font-medium
                  "
                >

                  <RefreshCcw size={16} />

                  Refresh

                </button>

              </div>

              {/* DETAILS */}

              <div className="
                grid
                grid-cols-2
                gap-4
                mt-5
              ">

                <InfoCard
                  icon={<Phone size={18} />}
                  label="Phone"
                  value={
                    editing
                    ? (
                        <input
                          value={editForm.phone}
                          onChange={(e)=>
                            setEditForm({
                              ...editForm,
                              phone:e.target.value
                            })
                          }
                          className="
                            border
                            rounded-lg
                            px-2
                            py-1
                            w-full
                          "
                        />
                      )
                    : customer.phone
                  }
                />

                <InfoCard
                  icon={<IndianRupee size={18} />}
                  label="Amount"
                  value={
                    editing
                    ? (
                        <input
                          value={editForm.amount}
                          onChange={(e)=>
                            setEditForm({
                              ...editForm,
                              amount:e.target.value
                            })
                          }
                          className="
                            border
                            rounded-lg
                            px-2
                            py-1
                            w-full
                          "
                        />
                      )
                    : `₹${customer.amount}`
                  }
                />

                <InfoCard
                  icon={<CalendarDays size={18} />}
                  label="Issue Date"
                  value={
                    editing
                    ? (
                        <input
                          type="date"
                          value={editForm.issue_date}
                          onChange={(e)=>
                            setEditForm({
                              ...editForm,
                              issue_date:e.target.value
                            })
                          }
                          className="
                            border
                            rounded-lg
                            px-2
                            py-1
                            w-full
                          "
                        />
                      )
                    : customer.issue_date
                  }
                />

                <InfoCard
                  icon={<IndianRupee size={18} />}
                  label="Monthly Due"
                  value={`₹${customer.monthly_due}`}
                />

              </div>

            </div>

            {/* INSTALLMENTS */}

            <div>

              <h3 className="
                text-xl
                font-semibold
                text-gray-800
                mb-4
              ">
                Installments
              </h3>

              <div className="
                space-y-3
              ">

                {

                  customer.payments.map(
                    (payment,index)=>(

                      <div
                        key={index}
                        className="
                          border
                          border-gray-100
                          rounded-2xl
                          p-4
                          flex
                          justify-between
                          items-center
                          flex-wrap
                          gap-4
                        "
                      >

                        <div>

                          <p className="
                            font-semibold
                            text-gray-800
                          ">
                            Installment
                            {' '}
                            {payment.month}
                          </p>

                          <p className="
                            text-sm
                            text-gray-500
                            mt-1
                          ">
                            Amount:
                            ₹{customer.monthly_due}
                          </p>

                          <p className="
                            text-sm
                            text-gray-500
                            mt-1
                          ">
                            Due:
                            {' '}
                            {payment.dueDate}
                          </p>

                          <p className={`
                            text-sm
                            mt-1
                            ${
                              payment.paid
                              ? 'text-green-600'
                              : 'text-yellow-600'
                            }
                          `}>

                            {
                              payment.paid
                              ? `Paid on ${payment.paidDate}`
                              : 'Pending'
                            }

                          </p>

                        </div>

                        {

                          !payment.paid && (

                            <div className="
                              flex
                              flex-col
                              gap-2
                            ">

                              <input
                                type="date"
                                value={
                                  paymentDates[index] || ''
                                }
                                onChange={(e)=>
                                  setPaymentDates({
                                    ...paymentDates,
                                    [index]:e.target.value
                                  })
                                }
                                className="
                                  border
                                  rounded-xl
                                  px-3
                                  py-2
                                "
                              />

                              <button
                                onClick={()=>
                                  markPaid(
                                    index,
                                    paymentDates[index]
                                  )
                                }
                                className="
                                  bg-green-500
                                  hover:bg-green-600
                                  text-white
                                  px-4
                                  py-2
                                  rounded-xl
                                  text-sm
                                  font-medium
                                "
                              >
                                Save Payment
                              </button>

                            </div>

                          )

                        }

                      </div>

                    )
                  )

                }

              </div>

            </div>

          </div>

        )

      }

    </div>
  )
}

function InfoCard({
  icon,
  label,
  value
}) {

  return (

    <div className="
      bg-white
      rounded-2xl
      p-4
      border
      border-gray-100
    ">

      <div className="
        flex
        items-center
        gap-2
        text-blue-600
        mb-2
      ">

        {icon}

        <p className="
          text-sm
          text-gray-500
        ">
          {label}
        </p>

      </div>

      <div className="
        font-semibold
        text-gray-800
      ">
        {value}
      </div>

    </div>
  )
}