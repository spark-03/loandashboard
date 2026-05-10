import { RefreshCcw } from 'lucide-react'
import CustomerCard from './CustomerCard'

export default function Section({
  title,
  customers,
  markPaid,
  hideButton = false,
  paymentDates,
  setPaymentDates,
  updatingPayment
}) {

  return (

    <div className="
      bg-white
      rounded-3xl
      p-5
      shadow-sm
      border
      border-gray-100
    ">

      <div className="
        flex
        justify-between
        items-center
        mb-5
      ">

        <h2 className="
          text-2xl
          font-bold
          text-gray-800
        ">
          {title}
        </h2>

        <button
          onClick={() =>
            window.location.reload()
          }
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
          "
        >

          <RefreshCcw size={16} />

          Refresh

        </button>

      </div>

      <div className="space-y-4">

        {

          customers.length === 0 ? (

            <div className="
              text-center
              py-8
              text-gray-500
            ">
              No Customers Found
            </div>

          ) : (

            customers.map(customer => (

              <CustomerCard
                key={
                  customer.id +
                  customer.payment.month
                }
                customer={customer}
                markPaid={markPaid}
                hideButton={hideButton}
                paymentDates={paymentDates}
                setPaymentDates={setPaymentDates}
                updatingPayment={updatingPayment}
              />

            ))

          )

        }

      </div>

    </div>

  )

}