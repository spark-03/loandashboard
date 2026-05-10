export default function MonthFilter({
    selectedMonth,
    setSelectedMonth,
    selectedYear,
    setSelectedYear,
    monthNames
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
          flex-wrap
          gap-4
        ">
  
          <h2 className="
            text-2xl
            font-bold
            text-gray-800
          ">
            Monthly Collection Report
          </h2>
  
          <div className="
            flex
            gap-3
          ">
  
            <select
              value={selectedMonth}
              onChange={(e)=>
                setSelectedMonth(
                  Number(e.target.value)
                )
              }
              className="
                border
                rounded-xl
                px-4
                py-2
              "
            >
  
              {
  
                monthNames.map(
                  (month,index)=>(
  
                    <option
                      key={index}
                      value={index}
                    >
                      {month}
                    </option>
  
                  )
                )
  
              }
  
            </select>
  
            <select
              value={selectedYear}
              onChange={(e)=>
                setSelectedYear(
                  Number(e.target.value)
                )
              }
              className="
                border
                rounded-xl
                px-4
                py-2
              "
            >
  
              <option>2025</option>
              <option>2026</option>
              <option>2027</option>
  
            </select>
  
          </div>
  
        </div>
  
      </div>
    )
  }