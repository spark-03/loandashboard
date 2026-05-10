export default function SummaryCard({
    icon,
    title,
    value,
    color
  }) {
  
    const colors = {
      green:'bg-green-100 text-green-700',
      blue:'bg-blue-100 text-blue-700',
      yellow:'bg-yellow-100 text-yellow-700',
      red:'bg-red-100 text-red-700',
      purple:'bg-purple-100 text-purple-700',
      gray:'bg-gray-100 text-gray-700'
    }
  
    return (
  
      <div className="
        bg-white
        rounded-3xl
        p-5
        shadow-sm
        border
        border-gray-100
      ">
  
        <div className={`
          inline-flex
          p-3
          rounded-2xl
          ${colors[color]}
        `}>
  
          {icon}
  
        </div>
  
        <p className="
          text-sm
          text-gray-500
          mt-3
        ">
          {title}
        </p>
  
        <h3 className="
          text-2xl
          font-bold
          text-gray-800
          mt-1
        ">
          {value}
        </h3>
  
      </div>
    )
  }