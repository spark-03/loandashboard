import { useEffect, useState } from 'react'

import { supabase } from '../services/supabase'

import {
  calculateLoanDisbursed
} from '../utils/reportHelpers'

import {
  calculateInstallmentStats
} from '../utils/collectionCalculations'

export default function useCollections() {

  const currentDate = new Date()

  const [selectedMonth, setSelectedMonth] =
    useState(currentDate.getMonth())

  const [selectedYear, setSelectedYear] =
    useState(currentDate.getFullYear())

  const [customers, setCustomers] =
    useState([])

  const [dueCustomers, setDueCustomers] =
    useState([])

  const [paidCustomers, setPaidCustomers] =
    useState([])

  const [overdueCustomers, setOverdueCustomers] =
    useState([])

  const [paymentDates, setPaymentDates] =
    useState({})

  const [updatingPayment, setUpdatingPayment] =
    useState(false)

  const [summary, setSummary] =
    useState({
      paidCustomers:0,
      activeCustomers:0,
      newCustomers:0,
      totalCollection:0,
      totalInterest:0,
      closedAccounts:0,
      totalDisbursed:0,
      pendingCustomers:0
    })

  async function loadCollections() {

    const { data, error } = await supabase
      .from('customers')
      .select('*')

    if(error){
      console.log(error)
      return
    }

    setCustomers(data || [])

    const paid = []

    let totalCollection = 0
    let totalInterest = 0
    let paidCount = 0
    let activeCount = 0
    let closedAccounts = 0

    data.forEach(customer => {

      const issueDate =
        new Date(customer.issue_date)

      // ACTIVE CUSTOMERS

      const loanStarted =

        issueDate.getFullYear() < selectedYear ||

        (
          issueDate.getFullYear() === selectedYear &&
          issueDate.getMonth() <= selectedMonth
        )

      const paidDates = [

        customer.month1_paid_date,

        customer.month2_paid_date,

        customer.month3_paid_date,

        customer.month4_paid_date,

        customer.month5_paid_date

      ]

      const completedPayments =

        paidDates.filter(date => {

          if(!date) return false

          const paidDate =
            new Date(date)

          return (

            paidDate.getFullYear() < selectedYear ||

            (
              paidDate.getFullYear() === selectedYear &&
              paidDate.getMonth() <= selectedMonth
            )

          )

        })

      const isCompleted =
        completedPayments.length >= 5

      if(
        loanStarted &&
        !isCompleted
      ){
        activeCount++
      }

      // INSTALLMENTS PAID

      paidDates.forEach((date,index)=>{

        if(!date) return

        const paidDate =
          new Date(date)

        const samePaidMonth =

          paidDate.getMonth() === selectedMonth &&
          paidDate.getFullYear() === selectedYear

        if(samePaidMonth){

          paid.push({
            ...customer,
            paymentIndex:index,
            payment:{
              month:index + 1,
              paid:true,
              paidDate:date
            }
          })

          paidCount++

          totalCollection +=
            Number(customer.monthly_due || 0)

          totalInterest +=
            Number(customer.amount || 0) * 0.04

          if(index === 4){
            closedAccounts++
          }

        }

      })

    })

    setPaidCustomers(paid)

    setDueCustomers([])

    setOverdueCustomers([])

    const disbursedData =
      calculateLoanDisbursed(
        data,
        selectedMonth,
        selectedYear
      )

    setSummary({
      paidCustomers:paidCount,
      activeCustomers:activeCount,
      newCustomers:
        disbursedData.newCustomers,
      totalCollection:totalCollection,
      totalInterest:totalInterest,
      closedAccounts:closedAccounts,
      totalDisbursed:
        disbursedData.totalDisbursed,
      pendingCustomers:0
    })

  }

  async function markPaid(
    customer,
    monthNumber,
    selectedDate
  ){
  
    if(updatingPayment) return
  
    setUpdatingPayment(true)
  
    console.log('MONTH:', monthNumber)
  
    let updateData = {}
  
    if(monthNumber === 1){
  
      updateData = {
        month1_paid_date:
          selectedDate ||
          new Date()
            .toISOString()
            .split('T')[0]
      }
  
    }
  
    else if(monthNumber === 2){
  
      updateData = {
        month2_paid_date:
          selectedDate ||
          new Date()
            .toISOString()
            .split('T')[0]
      }
  
    }
  
    else if(monthNumber === 3){
  
      updateData = {
        month3_paid_date:
          selectedDate ||
          new Date()
            .toISOString()
            .split('T')[0]
      }
  
    }
  
    else if(monthNumber === 4){
  
      updateData = {
        month4_paid_date:
          selectedDate ||
          new Date()
            .toISOString()
            .split('T')[0]
      }
  
    }
  
    else if(monthNumber === 5){
  
      updateData = {
        month5_paid_date:
          selectedDate ||
          new Date()
            .toISOString()
            .split('T')[0]
      }
  
    }
  
    console.log(updateData)
  
    const { error } = await supabase
      .from('customers')
      .update(updateData)
      .eq('id', customer.id)
  
    setUpdatingPayment(false)
  
    if(error){
  
      console.log(error)
  
      alert(error.message)
  
      return
  
    }
  
    loadCollections()
  
  }

  useEffect(()=>{
    loadCollections()
  },[
    selectedMonth,
    selectedYear
  ])

  const installmentStats =
    calculateInstallmentStats(
      customers,
      selectedMonth + 1,
      selectedYear
    )

  return {

    customers,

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

  }

}