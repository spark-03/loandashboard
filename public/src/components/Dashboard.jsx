import { useEffect, useState } from 'react'

import {
  Users,
  Wallet,
  IndianRupee,
  BadgeCheck,
  RefreshCcw
} from 'lucide-react'

import { supabase } from '../services/supabase'

export default function Dashboard() {

  const currentMonthName =
    new Date().toLocaleString(
      'default',
      { month:'long' }
    )

  const [stats, setStats] = useState({
    totalCustomers:0,
    activeLoans:0,
    completedLoans:0,
    totalAmount:0,
    monthlyCollection:0,
    pendingCollections:0,
    lastToken:0,
    monthlyNewAccounts:0,
    monthlyDisbursed:0,
    monthlyCollected:0,
    interestEarned:0
  })

  const [recentCustomers, setRecentCustomers] =
    useState([])

  async function loadDashboard() {

    const { data, error } = await supabase
      .from('customers')
      .select('*')

    if(error){
      console.log(error)
      return
    }

    const totalCustomers = data.length

    const activeLoans =
      data.filter(
        c => c.status === 'ACTIVE'
      ).length

    const completedLoans =
      data.filter(
        c => c.status === 'COMPLETED'
      ).length

    const totalAmount =
      data.reduce(
        (sum,c)=>
          sum + Number(c.amount),
        0
      )

    const monthlyCollection =
      data
        .filter(c =>
          c.status === 'ACTIVE'
        )
        .reduce(
          (sum,c)=>
            sum + Number(c.monthly_due),
          0
        )

    const pendingCollections =
      data.filter(c =>
        c.payments.some(
          p => !p.paid
        )
      ).length

    const lastToken =
      data.length > 0
        ? data[data.length - 1].token
        : 0

    const currentMonth =
      new Date().getMonth()

    const currentYear =
      new Date().getFullYear()

    // NEW ACCOUNTS

    const monthlyNewAccounts =
      data.filter(c => {

        const date =
          new Date(c.issue_date)

        return (
          date.getMonth() === currentMonth &&
          date.getFullYear() === currentYear
        )

      }).length

    // AMOUNT DISBURSED

    const monthlyDisbursed =
      data
        .filter(c => {

          const date =
            new Date(c.issue_date)

          return (
            date.getMonth() === currentMonth &&
            date.getFullYear() === currentYear
          )

        })
        .reduce(
          (sum,c)=>
            sum + Number(c.amount),
          0
        )

    // COLLECTION + INTEREST

    let monthlyCollected = 0

    let interestEarned = 0

    data.forEach(customer => {

      customer.payments.forEach(payment => {

        if(payment.paid && payment.paidDate){

          const paidDate =
            new Date(payment.paidDate)

          const sameMonth =
            paidDate.getMonth() === currentMonth &&
            paidDate.getFullYear() === currentYear

          if(sameMonth){

            monthlyCollected +=
              Number(customer.monthly_due)

            interestEarned +=
              Number(customer.amount) * 0.04

          }

        }

      })

    })

    const recent =
      [...data]
        .reverse()
        .slice(0,5)

    setRecentCustomers(recent)

    setStats({
      totalCustomers,
      activeLoans,
      completedLoans,
      totalAmount,
      monthlyCollection,
      pendingCollections,
      lastToken,
      monthlyNewAccounts,
      monthlyDisbursed,
      monthlyCollected,
      interestEarned
    })
  }

  useEffect(()=>{
    loadDashboard()
  },[])

  return (

    <div className="space-y-5">

      {/* HEADER */}

      <div className="
        bg-white
        rounded-3xl
        p-6
        shadow-sm
        border
        border-gray-100
      ">

        <p className="
          text-gray-500
          text-sm
        ">
          Welcome Back 👋
        </p>

        <h2 className="
          text-3xl
          font-bold
          text-gray-800
          mt-2
        ">
          Loan Dashboard
        </h2>

        <div className="
          flex
          justify-between
          items-center
          flex-wrap
          gap-4
          mt-4
        ">

          <p className="
            text-gray-500
          ">
            Manage loans and collections efficiently
          </p>

          <button
            onClick={loadDashboard}
            className="
              flex
              items-center
              gap-2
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

            <RefreshCcw size={16} />

            Refresh

          </button>

        </div>

      </div>

      {/* MAIN STATS */}

      <div className="
        grid
        grid-cols-2
        gap-4
      ">

        <StatCard
          title="Customers"
          value={stats.totalCustomers}
          icon={<Users size={24} />}
        />

        <StatCard
          title="Active Loans"
          value={stats.activeLoans}
          icon={<Wallet size={24} />}
        />

        <StatCard
          title="Completed"
          value={stats.completedLoans}
          icon={<BadgeCheck size={24} />}
        />

        <StatCard
          title="Total Amount"
          value={`₹${stats.totalAmount}`}
          icon={<IndianRupee size={24} />}
        />

      </div>

      {/* MONTHLY REPORT */}

      <div className="
        bg-white
        rounded-3xl
        p-5
        shadow-sm
        border
        border-gray-100
      ">

        <h3 className="
          text-xl
          font-semibold
          text-gray-800
          mb-4
        ">
          {currentMonthName} Report
        </h3>

        <ReportRow
          label={`Collections ${currentMonthName}`}
          value={`₹${stats.monthlyCollected}`}
        />

        <ReportRow
          label="New Accounts"
          value={stats.monthlyNewAccounts}
        />

        <ReportRow
          label="Amount Disbursed"
          value={`₹${stats.monthlyDisbursed}`}
        />

        <ReportRow
          label={`Interest Earned ${currentMonthName}`}
          value={`₹${Math.round(stats.interestEarned)}`}
        />

      </div>

      {/* COLLECTION SUMMARY */}

      <div className="
        bg-white
        rounded-3xl
        p-5
        shadow-sm
        border
        border-gray-100
      ">

        <h3 className="
          text-xl
          font-semibold
          text-gray-800
          mb-4
        ">
          Collection Summary
        </h3>

        <ReportRow
          label="Monthly Expected"
          value={`₹${stats.monthlyCollection}`}
        />

        <ReportRow
          label="Pending Collections"
          value={stats.pendingCollections}
        />

        <ReportRow
          label="Last Token"
          value={stats.lastToken}
        />

      </div>

      {/* RECENT CUSTOMERS */}

      <div className="
        bg-white
        rounded-3xl
        p-5
        shadow-sm
        border
        border-gray-100
      ">

        <h3 className="
          text-xl
          font-semibold
          text-gray-800
          mb-4
        ">
          Recent Customers
        </h3>

        {

          recentCustomers.map(customer=>(

            <div
              key={customer.id}
              className="
                flex
                justify-between
                items-center
                py-3
                border-b
                last:border-none
              "
            >

              <div>

                <p className="
                  font-medium
                  text-gray-800
                ">
                  {customer.lady_name}
                </p>

                <p className="
                  text-sm
                  text-gray-500
                ">
                  Token:
                  {customer.token}
                </p>

              </div>

              <div className="
                text-right
              ">

                <p className="
                  font-semibold
                ">
                  ₹{customer.amount}
                </p>

                <p className="
                  text-xs
                  text-gray-500
                ">
                  {customer.status}
                </p>

              </div>

            </div>

          ))

        }

      </div>

    </div>
  )
}

function StatCard({
  title,
  value,
  icon
}) {

  return (

    <div className="
      bg-white
      rounded-2xl
      p-5
      shadow-sm
      border
      border-gray-100
    ">

      <div className="
        flex
        justify-between
        items-center
      ">

        <div>

          <p className="
            text-sm
            text-gray-500
          ">
            {title}
          </p>

          <h3 className="
            text-2xl
            font-bold
            mt-2
            text-gray-800
          ">
            {value}
          </h3>

        </div>

        <div className="
          bg-blue-100
          text-blue-600
          p-3
          rounded-xl
        ">

          {icon}

        </div>

      </div>

    </div>
  )
}

function ReportRow({
  label,
  value
}) {

  return (

    <div className="
      flex
      justify-between
      py-3
      border-b
      last:border-none
    ">

      <span className="
        text-gray-500
      ">
        {label}
      </span>

      <span className="
        font-semibold
        text-gray-800
      ">
        {value}
      </span>

    </div>
  )
}