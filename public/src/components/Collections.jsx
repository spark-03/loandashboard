import {
  IndianRupee,
  Users,
  Wallet,
  BadgeCheck,
  Clock3
} from 'lucide-react'

import SummaryCard from './collections/SummaryCard'
import Section from './collections/Section'
import MonthFilter from './collections/MonthFilter'
import InstallmentBreakdown from './collections/InstallmentBreakdown'

import useCollections from '../hooks/useCollections'

export default function Collections() {

  const {

    dueCustomers,

    paidCustomers,

    overdueCustomers,

    summary,

    paymentDates,

    setPaymentDates,

    updatingPayment,

    markPaid,

    installmentStats,

    selectedMonth,

    setSelectedMonth,

    selectedYear,

    setSelectedYear

  } = useCollections()

  const monthNames = [

    'January',

    'February',

    'March',

    'April',

    'May',

    'June',

    'July',

    'August',

    'September',

    'October',

    'November',

    'December'

  ]

  return (

    <div className="space-y-6">

      {/* MONTH FILTER */}

      <MonthFilter
        selectedMonth={selectedMonth}
        setSelectedMonth={setSelectedMonth}
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
        monthNames={monthNames}
      />

      {/* SUMMARY */}

      <div className="
        grid
        grid-cols-2
        gap-4
      ">

        <SummaryCard
          icon={<BadgeCheck size={22} />}
          title="Installments Paid"
          value={summary.paidCustomers}
          color="green"
        />

        <SummaryCard
          icon={<Users size={22} />}
          title="Active Customers"
          value={summary.activeCustomers}
          color="blue"
        />

        <SummaryCard
          icon={<Users size={22} />}
          title="Loans Disbursed"
          value={summary.newCustomers}
          color="purple"
        />

        <SummaryCard
          icon={<IndianRupee size={22} />}
          title="Amount Disbursed"
          value={`₹${summary.totalDisbursed}`}
          color="blue"
        />

        <SummaryCard
          icon={<Wallet size={22} />}
          title="Total Collection"
          value={`₹${summary.totalCollection}`}
          color="yellow"
        />

        <SummaryCard
          icon={<IndianRupee size={22} />}
          title="Total Interest"
          value={`₹${summary.totalInterest}`}
          color="green"
        />

        <SummaryCard
          icon={<BadgeCheck size={22} />}
          title="Accounts Closed"
          value={summary.closedAccounts}
          color="gray"
        />

        <SummaryCard
          icon={<Clock3 size={22} />}
          title="Pending Customers"
          value={summary.pendingCustomers}
          color="red"
        />

      </div>

      {/* INSTALLMENT BREAKDOWN */}

      <InstallmentBreakdown
        stats={installmentStats}
      />

      {/* PENDING */}

      <Section
        title="Pending Customers"
        customers={dueCustomers}
        markPaid={markPaid}
        paymentDates={paymentDates}
        setPaymentDates={setPaymentDates}
        updatingPayment={updatingPayment}
      />

      {/* PAID */}

      <Section
        title="Paid Customers"
        customers={paidCustomers}
        hideButton={true}
      />

      {/* OVERDUE */}

      <Section
        title="Overdue Customers"
        customers={overdueCustomers}
        markPaid={markPaid}
        paymentDates={paymentDates}
        setPaymentDates={setPaymentDates}
        updatingPayment={updatingPayment}
      />

    </div>

  )

}