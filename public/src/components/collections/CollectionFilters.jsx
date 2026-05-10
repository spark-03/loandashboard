export default function CollectionFilters({
    searchTerm,
    setSearchTerm,
    selectedInstallment,
    setSelectedInstallment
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
          flex-wrap
          gap-4
        ">
  
          <input
            type="text"
            placeholder="
              Search Name / Token / Phone
            "
            value={searchTerm}
            onChange={(e)=>
              setSearchTerm(
                e.target.value
              )
            }
            className="
              flex-1
              border
              rounded-xl
              px-4
              py-3
              min-w-[250px]
            "
          />
  
          <select
            value={selectedInstallment}
            onChange={(e)=>
              setSelectedInstallment(
                e.target.value
              )
            }
            className="
              border
              rounded-xl
              px-4
              py-3
            "
          >
  
            <option value="">
              All Installments
            </option>
  
            <option value="1200">
              ₹1200
            </option>
  
            <option value="2400">
              ₹2400
            </option>
  
            <option value="3600">
              ₹3600
            </option>
  
            <option value="4800">
              ₹4800
            </option>
  
          </select>
  
        </div>
  
      </div>
  
    )
  }