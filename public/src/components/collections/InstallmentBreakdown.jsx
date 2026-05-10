const InstallmentBreakdown = ({ stats }) => {
    return (
      <div className="bg-white rounded-xl shadow-md p-5 mt-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">
            Installment Breakdown
          </h2>
        </div>
  
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="p-3 text-left border">
                  Installment
                </th>
  
                <th className="p-3 text-center border">
                  Count
                </th>
  
                <th className="p-3 text-right border">
                  Total Collection
                </th>
              </tr>
            </thead>
  
            <tbody>
              {Object.entries(stats).map(([amount, data]) => (
                <tr
                  key={amount}
                  className="hover:bg-gray-50"
                >
                  <td className="p-3 border font-medium">
                    ₹{amount}
                  </td>
  
                  <td className="p-3 border text-center">
                    {data.count}
                  </td>
  
                  <td className="p-3 border text-right font-semibold text-green-600">
                    ₹{data.total.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };
  
  export default InstallmentBreakdown;