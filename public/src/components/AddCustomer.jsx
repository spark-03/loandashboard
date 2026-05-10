import { useEffect, useState } from 'react'

import {
  UserPlus
} from 'lucide-react'

import { useLocation } from 'react-router-dom'

import { supabase } from '../services/supabase'

export default function AddCustomer() {

  const location = useLocation()

  const existingCustomer =
    location.state?.customer

  const [loading, setLoading] =
    useState(false)

  const [form, setForm] = useState({
    token:'',
    ladyName:'',
    husbandName:'',
    phone:'',
    amount:'',
    issueDate:''
  })

  useEffect(()=>{

    if(existingCustomer){

      setForm(prev => ({
        ...prev,
        ladyName:
          existingCustomer.lady_name || '',
        husbandName:
          existingCustomer.husband_name || '',
        phone:
          existingCustomer.phone || ''
      }))

    }

  },[existingCustomer])

  function handleChange(e){

    setForm({
      ...form,
      [e.target.name]: e.target.value
    })

  }

  function generatePayments(issueDate){

    const payments = []

    const baseDate =
      new Date(issueDate)

    for(let i=1; i<=5; i++){

      const dueDate =
        new Date(baseDate)

      dueDate.setMonth(
        dueDate.getMonth() + (i - 1)
      )

      payments.push({
        month:i,
        paid:false,
        dueDate:
          dueDate
            .toISOString()
            .split('T')[0]
      })

    }

    return payments

  }

  async function saveCustomer(){

    if(
      !form.token ||
      !form.ladyName ||
      !form.phone ||
      !form.amount ||
      !form.issueDate
    ){

      alert('Please fill all required fields')

      return

    }

    setLoading(true)

    const { data:existingToken } =
      await supabase
        .from('customers')
        .select('token')
        .eq('token', form.token)

    if(existingToken.length > 0){

      setLoading(false)

      alert('Token already exists')

      return

    }

    const principalPart =
      Number(form.amount) / 5

    const monthlyInterest =
      Number(form.amount) * 0.04

    const monthlyDue =
      principalPart + monthlyInterest

    const payments =
      generatePayments(form.issueDate)

    const { error } = await supabase
      .from('customers')
      .insert([
        {
          token: form.token,

          lady_name: form.ladyName,

          husband_name: form.husbandName,

          phone: form.phone,

          amount: form.amount,

          issue_date: form.issueDate,

          monthly_due: monthlyDue,

          status:'ACTIVE',

          payments,

          month1_paid_date:null,

          month2_paid_date:null,

          month3_paid_date:null,

          month4_paid_date:null,

          month5_paid_date:null

        }
      ])

    setLoading(false)

    if(error){

      alert(error.message)

      return

    }

    alert('Loan Created Successfully')

    setForm({
      token:'',
      ladyName:
        existingCustomer?.lady_name || '',
      husbandName:
        existingCustomer?.husband_name || '',
      phone:
        existingCustomer?.phone || '',
      amount:'',
      issueDate:''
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

          <UserPlus size={24} />

        </div>

        <div>

          <h2 className="
            text-2xl
            font-bold
            text-gray-800
          ">
            Add Loan
          </h2>

          <p className="
            text-gray-500
            text-sm
          ">
            Enter loan details
          </p>

        </div>

      </div>

      {

        existingCustomer && (

          <div className="
            bg-green-50
            border
            border-green-200
            rounded-2xl
            p-4
            mb-5
          ">

            <p className="
              text-green-700
              font-medium
            ">
              Existing customer selected
            </p>

            <p className="
              text-sm
              text-green-600
              mt-1
            ">
              Customer details auto-filled
            </p>

          </div>

        )

      }

      <div className="
        space-y-4
      ">

        <Input
          name="token"
          placeholder="New Token Number"
          value={form.token}
          onChange={handleChange}
        />

        <Input
          name="ladyName"
          placeholder="Lady Name"
          value={form.ladyName}
          onChange={handleChange}
        />

        <Input
          name="husbandName"
          placeholder="Husband Name"
          value={form.husbandName}
          onChange={handleChange}
        />

        <Input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
        />

        <Input
          type="number"
          name="amount"
          placeholder="Loan Amount"
          value={form.amount}
          onChange={handleChange}
        />

        <Input
          type="date"
          name="issueDate"
          value={form.issueDate}
          onChange={handleChange}
        />

      </div>

      <button
        onClick={saveCustomer}
        disabled={loading}
        className="
          w-full
          bg-blue-600
          hover:bg-blue-700
          text-white
          py-4
          rounded-2xl
          font-semibold
          mt-6
          transition
        "
      >

        {
          loading
            ? 'Saving...'
            : 'Create Loan'
        }

      </button>

    </div>

  )

}

function Input(props){

  return(

    <input
      {...props}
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
        text-gray-800
      "
    />

  )

}