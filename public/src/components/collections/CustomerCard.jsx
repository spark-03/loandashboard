export default function CustomerCard({
  customer,
  markPaid,
  hideButton=false,
  paymentDates,
  setPaymentDates,
  updatingPayment
}) {

  return (

    <div
      className="
        border
        border-gray-100
        rounded-2xl
        p-4
      "
    >

      <div className="
        flex
        justify-between
        items-start
        flex-wrap
        gap-4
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
          ">
            Token:
            {customer.token}
          </p>

          <div className="
            mt-2
            space-y-1
          ">

            <p className="
              text-sm
              text-gray-600
            ">
              Amount:
              ₹{customer.amount}
            </p>

            <p className="
              text-sm
              text-gray-600
            ">
              Monthly:
              ₹{customer.monthly_due}
            </p>

            <p className="
              text-sm
              text-gray-600
            ">
              Installment:
              {customer.payment.month}
            </p>

            {

              customer.payment.dueDate && (

                <p className="
                  text-sm
                  text-gray-600
                ">
                  Due:
                  {
                    new Date(
                      customer.payment.dueDate
                    ).toLocaleDateString()
                  }
                </p>

              )

            }

          </div>

        </div>

        <div className="
          flex
          flex-col
          gap-2
        ">

          {

            !hideButton && (

              <>

                <input
                  type="date"
                  value={
                    paymentDates[
                      customer.id
                    ] || ''
                  }
                  onChange={(e)=>
                    setPaymentDates({
                      ...paymentDates,
                      [customer.id]:
                        e.target.value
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
                  disabled={
                    updatingPayment
                  }
                  onClick={()=>
                    markPaid(
                      customer,

                      // USE INSTALLMENT NUMBER
                      // NOT OLD ARRAY INDEX

                      customer.payment.month,

                      paymentDates[
                        customer.id
                      ]
                    )
                  }
                  className="
                    bg-green-600
                    hover:bg-green-700
                    text-white
                    px-4
                    py-2
                    rounded-xl
                  "
                >

                  Mark Paid

                </button>

              </>

            )

          }

        </div>

      </div>

    </div>

  )

}