export const calculateLoanDisbursed = (
  customers,
  selectedMonth,
  selectedYear
) => {

  let newCustomers = 0

  let totalDisbursed = 0

  customers.forEach(customer => {

    if(!customer.issue_date) return

    const issueDate =
      new Date(customer.issue_date)

    const sameMonth =

      issueDate.getMonth() === selectedMonth &&
      issueDate.getFullYear() === selectedYear

    if(sameMonth){

      newCustomers++

      totalDisbursed +=
        Number(customer.amount || 0)

    }

  })

  return {

    newCustomers,

    totalDisbursed

  }

}