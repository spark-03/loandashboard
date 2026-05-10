export const parsePayments = (
    paymentsData
  ) => {
  
    try {
  
      return typeof paymentsData === 'string'
        ? JSON.parse(paymentsData)
        : paymentsData || []
  
    } catch(error) {
  
      console.log(
        'Payment Parse Error',
        error
      )
  
      return []
  
    }
  
  }